import React, { useEffect } from 'react';
import { View, FlatList, StyleSheet, Text, ActivityIndicator, SafeAreaView, StatusBar } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/store';
import { fetchFavorites } from '../../store/slices/interactionSlice';
import MovieCard from '../../components/MovieCard';
import { useNavigation } from '@react-navigation/native';

const FavoritesScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation<any>();
  const { favorites, loading } = useSelector((state: RootState) => state.interaction);

  useEffect(() => {
    dispatch(fetchFavorites());
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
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
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          !loading ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Henüz favori eklemediniz.</Text>
            </View>
          ) : null
        }
        refreshing={loading}
        onRefresh={() => dispatch(fetchFavorites())}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  list: { padding: 16 },
  emptyContainer: { alignItems: 'center', marginTop: 100 },
  emptyText: { color: '#666', fontSize: 16 }
});

export default FavoritesScreen;