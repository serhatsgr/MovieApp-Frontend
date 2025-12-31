import React, { useEffect, useState } from 'react';
import { 
  View, Text, Image, ScrollView, StyleSheet, ActivityIndicator, Linking, TouchableOpacity, Dimensions, Platform
} from 'react-native';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';

import { CommonStackParamList } from '../../navigation/types';
import filmService from '../../services/filmService';
import { DtoFilm } from '../../models/film';
import { useAuth } from '../../hooks/useAuth';
import { AppDispatch, RootState } from '../../store/store';
import { fetchMyRating, rateMovie } from '../../store/slices/ratingsSlice';
import { toggleFavorite, toggleWatched } from '../../store/slices/interactionSlice';
import StarRating from '../../components/StarRating';
import CustomButton from '../../components/CustomButton';

const { width } = Dimensions.get('window');
const HERO_HEIGHT = 500; 

const MovieDetailsScreen = () => {
  const route = useRoute<RouteProp<CommonStackParamList, 'MovieDetails'>>();
  const navigation = useNavigation<any>();
  const { filmId } = route.params;
  const { isAdmin } = useAuth(); 
  const dispatch = useDispatch<AppDispatch>();

  const [film, setFilm] = useState<DtoFilm | null>(null);
  const [loading, setLoading] = useState(true);

  const myRating = useSelector((state: RootState) => state.ratings.myRatings[filmId] || 0);
  const { favorites, watched } = useSelector((state: RootState) => state.interaction);
  const isFav = favorites.some(f => f.id === filmId);
  const isWatched = watched.some(f => f.id === filmId);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [filmResponse] = await Promise.all([
          filmService.getFilmById(filmId),
          dispatch(fetchMyRating(filmId)).unwrap()
        ]);
        setFilm(filmResponse.data);
      } catch (error) {
        navigation.goBack();
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [filmId]);

  const handleRate = (score: number) => dispatch(rateMovie({ filmId, score }));
  const handleFav = () => { if (film) dispatch(toggleFavorite({ film, isFav })); };
  const handleWatch = () => { if (film) dispatch(toggleWatched({ film, isWatched })); };

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#E50914"/></View>;
  if (!film) return null;

  return (
    <ScrollView style={styles.container} bounces={false} showsVerticalScrollIndicator={false}>
      
      <View style={styles.heroContainer}>
        <Image
            source={{ uri: film.posterUrl }}
            style={styles.blurredBackground}
            blurRadius={Platform.OS === 'ios' ? 20 : 10} 
            resizeMode="cover"
        />
        
        <View style={styles.darkOverlay} />

        <View style={styles.posterContainer}>
            <Image
                source={{ uri: film.posterUrl }}
                style={styles.foregroundPoster}
                resizeMode="contain" 
            />
        </View>

        <LinearGradient colors={['transparent', '#000']} style={styles.gradient} />
      </View>
      
      <View style={styles.content}>
        <Text style={styles.title}>{film.title}</Text>
        
        <View style={styles.metaRow}>
          <Text style={styles.matchText}>
            {film.averageRating ? `${film.averageRating.toFixed(1)} Puan` : 'Yeni'}
          </Text>
          
          <Text style={styles.yearText}>{film.releaseDate.split('-')[0]}</Text>
          <View style={styles.hdBadge}><Text style={styles.hdText}>HD</Text></View>
        </View>

        {film.trailerUrl ? (
          <TouchableOpacity onPress={() => Linking.openURL(film.trailerUrl)} style={styles.playButton} activeOpacity={0.8}>
            <Ionicons name="play" size={24} color="black" />
            <Text style={styles.playText}>Oynat</Text>
          </TouchableOpacity>
        ) : null}

        <TouchableOpacity onPress={handleFav} style={styles.secondaryButton} activeOpacity={0.8}>
            <Ionicons name={isFav ? "checkmark" : "add"} size={24} color="#FFF" />
            <Text style={styles.secondaryText}>{isFav ? 'Listemden Çıkar' : 'Listeme Ekle'}</Text>
        </TouchableOpacity>

        <Text style={styles.description}>{film.description}</Text>
        
        <Text style={styles.castText}>Kategoriler: <Text style={{color: '#B3B3B3'}}>{film.categorys.join(', ')}</Text></Text>

        <View style={styles.actionRow}>
            <TouchableOpacity onPress={handleWatch} style={styles.actionItem}>
                <Ionicons name={isWatched ? "eye" : "eye-outline"} size={28} color={isWatched ? "#E50914" : "#FFF"} />
                <Text style={[styles.actionLabel, isWatched && {color: "#E50914"}]}>{isWatched ? 'İzlendi' : 'İzlemedim'}</Text>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => navigation.navigate('Comments', { filmId })} style={styles.actionItem}>
                <Ionicons name="chatbubble-outline" size={26} color="#FFF" />
                <Text style={styles.actionLabel}>Yorumlar</Text>
            </TouchableOpacity>

            <View style={styles.actionItem}>
               <StarRating rating={myRating} onRate={handleRate} size={24} />
               <Text style={styles.actionLabel}>Puanla</Text>
            </View>
        </View>

        {isAdmin && (
            <View style={styles.adminSection}>
                <Text style={styles.adminTitle}>Yönetici Paneli</Text>
                <CustomButton title="Düzenle" onPress={() => navigation.navigate('EditMovie', { filmId })} variant="outline" />
            </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' },
  
  heroContainer: {
      width: width,
      height: HERO_HEIGHT,
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden'
  },
  blurredBackground: {
      ...StyleSheet.absoluteFillObject,
      width: width,
      height: HERO_HEIGHT,
      opacity: 0.6
  },
  darkOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0,0,0,0.3)'
  },
  posterContainer: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.5,
      shadowRadius: 20,
      elevation: 10,
  },
  foregroundPoster: {
      width: width * 0.6,
      height: HERO_HEIGHT * 0.8,
      borderRadius: 12,
  },
  gradient: {
      width: '100%',
      height: '40%',
      position: 'absolute',
      bottom: 0,
  },

  content: { padding: 16, marginTop: -30 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#fff', marginBottom: 8, letterSpacing: 0.5, textAlign: 'center' },
  
  metaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 20, gap: 12 },
  matchText: { color: '#46d369', fontWeight: 'bold', fontSize: 14 },
  yearText: { color: '#999', fontSize: 14 },
  hdBadge: { borderWidth: 1, borderColor: '#666', borderRadius: 3, paddingHorizontal: 6, paddingVertical: 2 },
  hdText: { color: '#999', fontSize: 11, fontWeight: 'bold' },

  playButton: { 
    backgroundColor: '#fff', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', 
    padding: 12, borderRadius: 4, marginBottom: 12 
  },
  playText: { fontSize: 16, fontWeight: 'bold', color: '#000', marginLeft: 6 },
  
  secondaryButton: { 
    backgroundColor: '#2a2a2a', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', 
    padding: 12, borderRadius: 4, marginBottom: 24 
  },
  secondaryText: { fontSize: 16, fontWeight: 'bold', color: '#fff', marginLeft: 6 },

  description: { color: '#fff', fontSize: 15, lineHeight: 22, marginBottom: 16 },
  castText: { color: '#777', fontSize: 13, marginBottom: 20 },

  actionRow: { 
    flexDirection: 'row', justifyContent: 'space-around', marginVertical: 10, paddingVertical: 10,
    borderTopWidth: 1, borderTopColor: '#222' 
  },
  actionItem: { alignItems: 'center', gap: 6 },
  actionLabel: { color: '#777', fontSize: 12 },

  adminSection: { marginTop: 20, borderTopWidth: 1, borderTopColor: '#333', paddingTop: 15 },
  adminTitle: { color: '#555', marginBottom: 10, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 }
});

export default MovieDetailsScreen;