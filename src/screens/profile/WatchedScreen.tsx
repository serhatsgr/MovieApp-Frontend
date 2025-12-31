import React, { useEffect } from 'react';
import { View, FlatList, StyleSheet, Text, ActivityIndicator, SafeAreaView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/store';
import { fetchWatched } from '../../store/slices/interactionSlice';
import MovieCard from '../../components/MovieCard';
import { useNavigation } from '@react-navigation/native';

const WatchedScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigation = useNavigation<any>();
  const { watched, loading } = useSelector((state: RootState) => state.interaction);

  useEffect(() => { dispatch(fetchWatched()); }, []);

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={watched}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <MovieCard
            id={item.id}
            title={item.title}
            posterUrl={item.posterUrl}
            releaseDate={item.releaseDate}
            onPress={() => navigation.navigate('MovieDetails', { filmId: item.id })}
          />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={!loading ? <Text style={styles.empty}>İzlenen listeniz boş.</Text> : null}
        refreshing={loading}
        onRefresh={() => dispatch(fetchWatched())}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  list: { padding: 16 },
  empty: { textAlign: 'center', marginTop: 100, color: '#666', fontSize: 16 }
});

export default WatchedScreen;