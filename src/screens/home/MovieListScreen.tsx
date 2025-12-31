import React, { useState, useCallback } from 'react';
import { View, FlatList, Text, StyleSheet, RefreshControl, SafeAreaView, TouchableOpacity, StatusBar } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import filmService from '../../services/filmService';
import { DtoFilm, ListingType } from '../../models/film';
import MovieCard from '../../components/MovieCard';
import { useAuth } from '../../hooks/useAuth';
import { Ionicons } from '@expo/vector-icons';

const MovieListScreen = () => {
  const [films, setFilms] = useState<DtoFilm[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedType, setSelectedType] = useState<ListingType>('VISION');
  
  const navigation = useNavigation<any>(); 
  const { isAdmin } = useAuth();

  const fetchFilms = async () => {
    setLoading(true);
    try {
      const response = await filmService.getAllFilms(selectedType);
      setFilms(response.data);
    } catch (error) {
      console.log('Filmler getirilemedi:', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (isAdmin) {
        navigation.setOptions({
          headerRight: () => (
            <TouchableOpacity onPress={() => navigation.navigate('AddMovie')} style={{ marginRight: 10 }}>
              <Ionicons name="add-circle" size={28} color="#E50914" />
            </TouchableOpacity>
          ),
        });
      }
      fetchFilms();
    }, [isAdmin, navigation, selectedType])
  );

  const renderTabs = () => (
    <View style={styles.tabContainer}>
      {['VISION', 'ARCHIVE', 'SERIES'].map((type) => (
        <TouchableOpacity 
          key={type}
          style={[styles.tab, selectedType === type && styles.activeTab]} 
          onPress={() => setSelectedType(type as ListingType)}
        >
          <Text style={[styles.tabText, selectedType === type && styles.activeTabText]}>
            {type === 'VISION' ? 'Vizyon' : type === 'ARCHIVE' ? 'Arşiv' : 'Diziler'}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <View style={styles.headerArea}>
        {renderTabs()}
      </View>

      <FlatList
        data={films}
        renderItem={({ item }) => (
          <MovieCard
            id={item.id}
            title={item.title}
            posterUrl={item.posterUrl}
            releaseDate={item.releaseDate}
            description={item.description}
            onPress={() => navigation.navigate('MovieDetails', { filmId: item.id })}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchFilms} tintColor="#E50914" />}
        ListEmptyComponent={!loading ? <Text style={styles.emptyText}>İçerik bulunamadı.</Text> : null}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  headerArea: { paddingVertical: 12, backgroundColor: '#000' },
  listContent: { padding: 16, paddingBottom: 80 },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#666', fontSize: 16 },
  
  tabContainer: { flexDirection: 'row', paddingHorizontal: 16, gap: 12 },
  tab: { 
    paddingVertical: 8, 
    paddingHorizontal: 16,
    borderRadius: 20, 
    backgroundColor: '#1E1E1E', 
    borderWidth: 1, 
    borderColor: '#333'
  },
  activeTab: { backgroundColor: '#E50914', borderColor: '#E50914' },
  tabText: { color: '#B3B3B3', fontWeight: '600', fontSize: 13 },
  activeTabText: { color: '#fff' }
});

export default MovieListScreen;