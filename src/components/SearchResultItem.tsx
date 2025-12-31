import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DtoFilm } from '../models/film';

interface Props {
  item: DtoFilm;
  onPress: () => void;
}

const SearchResultItem: React.FC<Props> = ({ item, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <Image 
        source={{ uri: item.posterUrl || 'https://via.placeholder.com/150' }} 
        style={styles.poster} 
        resizeMode="cover"
      />
      
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.meta}>
            {item.releaseDate ? item.releaseDate.split('-')[0] : 'Yakında'} • {item.averageRating > 0 ? `${item.averageRating} Puan` : 'Yeni'}
        </Text>
      </View>

      <Ionicons name="play-circle-outline" size={28} color="#FFF" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#121212',
    marginBottom: 4, 
    padding: 8,
    borderRadius: 6
  },
  poster: {
    width: 80,
    height: 120,
    borderRadius: 4,
    backgroundColor: '#333'
  },
  content: {
    flex: 1,
    paddingHorizontal: 12,
    justifyContent: 'center',
    height: 120
  },
  title: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  meta: {
    color: '#B3B3B3',
    fontSize: 13,
  }
});

export default SearchResultItem;