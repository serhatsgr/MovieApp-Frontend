import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

interface Props {
  id: number;
  title: string;
  posterUrl: string;
  releaseDate?: string;
  description?: string;
  onPress: () => void;
}

const MovieCard: React.FC<Props> = ({ title, posterUrl, releaseDate, description, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <Image 
        source={{ uri: posterUrl || 'https://via.placeholder.com/150' }} 
        style={styles.poster} 
        resizeMode="cover"
      />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        {releaseDate && <Text style={styles.date}>{releaseDate.split('-')[0]}</Text>}
        {description && (
          <Text style={styles.description} numberOfLines={3}>{description}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#1E1E1E',
    borderRadius: 8,
    marginBottom: 12,
    overflow: 'hidden',
    height: 140,
  },
  poster: { 
    width: 93,
    height: '100%',
    backgroundColor: '#333'
  },
  content: { flex: 1, padding: 12, justifyContent: 'center' },
  title: { fontSize: 16, fontWeight: 'bold', color: '#FFF', marginBottom: 4 },
  date: { fontSize: 12, color: '#46d369', marginBottom: 6, fontWeight: 'bold' },
  description: { fontSize: 13, color: '#B3B3B3', lineHeight: 18 },
});

export default MovieCard;