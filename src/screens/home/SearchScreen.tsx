import React, { useState, useEffect, useCallback } from 'react';
import { View, FlatList, StyleSheet, Text, ActivityIndicator, Keyboard, TouchableWithoutFeedback } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import filmService from '../../services/filmService';
import { DtoFilm } from '../../models/film';
import SearchBar from '../../components/SearchBar';
import SearchResultItem from '../../components/SearchResultItem';

const SearchScreen = () => {
  const navigation = useNavigation<any>();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<DtoFilm[]>([]);
  const [loading, setLoading] = useState(false);
  
  const timerRef = React.useRef<NodeJS.Timeout | null>(null);

  const performSearch = async (text: string) => {
    if (text.length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const response = await filmService.searchFilms(text);
      setResults(response.data);
    } catch (error) {
      console.log('Search error', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (text: string) => {
    setQuery(text);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      performSearch(text);
    }, 500);
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    Keyboard.dismiss();
  };

  const renderEmptyState = () => {
    if (loading) return <ActivityIndicator size="large" color="#E50914" style={{ marginTop: 50 }} />;
    
    if (query.length > 0 && results.length === 0) {
      return (
        <View style={styles.center}>
          <Text style={styles.emptyText}>"{query}" ile ilgili içerik bulunamadı.</Text>
          <Text style={styles.subText}>Başka bir anahtar kelime deneyin.</Text>
        </View>
      );
    }

    if (query.length === 0) {
      return (
        <View style={styles.center}>
          <Ionicons name="search-outline" size={60} color="#333" />
          <Text style={styles.emptyText}>İzlemek istediğin içeriği ara.</Text>
          <Text style={styles.subText}>Film adı, dizi adı veya tür yazabilirsin.</Text>
        </View>
      );
    }
    return null;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={{ flex: 1 }}>
            <View style={styles.header}>
                <SearchBar 
                    value={query} 
                    onChangeText={handleSearchChange} 
                    onClear={handleClear}
                    autoFocus={true} 
                />
            </View>

            <FlatList
                data={results}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <SearchResultItem 
                        item={item} 
                        onPress={() => navigation.navigate('MovieDetails', { filmId: item.id })} 
                    />
                )}
                contentContainerStyle={styles.list}
                ListEmptyComponent={renderEmptyState}
                keyboardShouldPersistTaps="handled"
            />
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { paddingHorizontal: 16, paddingTop: 10 },
  list: { paddingHorizontal: 0, paddingBottom: 20 },
  
  center: { 
      flex: 1, 
      alignItems: 'center', 
      justifyContent: 'center', 
      marginTop: 100 
  },
  emptyText: { 
      color: '#FFF', 
      fontSize: 18, 
      fontWeight: 'bold', 
      marginTop: 15,
      textAlign: 'center'
  },
  subText: {
      color: '#666',
      fontSize: 14,
      marginTop: 8,
      textAlign: 'center'
  }
});

export default SearchScreen;