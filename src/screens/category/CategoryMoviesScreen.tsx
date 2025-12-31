import React, { useState, useCallback } from 'react';
import { View, FlatList, StyleSheet, ActivityIndicator, Text, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { RouteProp, useNavigation, useRoute, useFocusEffect } from '@react-navigation/native';
import { CategoryStackParamList } from '../../navigation/types';
import categoryService from '../../services/categoryService';
import MovieCard from '../../components/MovieCard';
import { DtoFilmSummary } from '../../models/category';
import { useAuth } from '../../hooks/useAuth';
import { Ionicons } from '@expo/vector-icons';

const CategoryMoviesScreen = () => {
  const route = useRoute<RouteProp<CategoryStackParamList, 'CategoryMovies'>>();
  const navigation = useNavigation<any>();
  
  const { categoryId, categoryName } = route.params;
  const { isAdmin } = useAuth();

  const [movies, setMovies] = useState<DtoFilmSummary[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMovies = async () => {
    try {
      const response = await categoryService.getCategoryById(categoryId);
      if (response.data && response.data.filmSummaries) {
        setMovies(response.data.filmSummaries);
      }
    } catch (error) {
      console.error('Kategori filmleri alınamadı:', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      navigation.setOptions({
        title: categoryName,
        headerStyle: { backgroundColor: '#000' },
        headerTintColor: '#FFF',
        headerTitleStyle: { fontWeight: 'bold' },
        headerRight: () => isAdmin ? (
          <TouchableOpacity 
            onPress={() => navigation.navigate('AddMovie', { categoryId, categoryName })} 
            style={{ marginRight: 10 }}
          >
            <Ionicons name="add-circle" size={28} color="#E50914" />
          </TouchableOpacity>
        ) : undefined
      });

      fetchMovies();
    }, [categoryId, categoryName, isAdmin, navigation])
  );

  const renderItem = ({ item }: { item: DtoFilmSummary }) => (
    <MovieCard
      id={item.id}
      title={item.title}
      posterUrl={item.posterUrl}
      onPress={() => navigation.navigate('MovieDetails', { filmId: item.id })}
    />
  );

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#E50914" /></View>;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <FlatList
        data={movies}
        renderItem={renderItem}
        keyExtractor={(item, index) => (item.id ? item.id.toString() : index.toString())}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
            <View style={styles.emptyContainer}>
                <Ionicons name="film-outline" size={60} color="#333" />
                <Text style={styles.emptyText}>Bu kategoride henüz içerik yok.</Text>
                {isAdmin && (
                    <Text style={styles.adminHint}>Sağ üstteki + butonuna basarak ekleyebilirsiniz.</Text>
                )}
            </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' },
  list: { padding: 16 },
  
  emptyContainer: { 
      flex: 1, 
      alignItems: 'center', 
      justifyContent: 'center', 
      marginTop: 100 
  },
  emptyText: { 
      color: '#666', 
      fontSize: 18, 
      fontWeight: '600', 
      marginTop: 15 
  },
  adminHint: {
      color: '#444',
      fontSize: 14,
      marginTop: 8,
      textAlign: 'center'
  }
});

export default CategoryMoviesScreen;