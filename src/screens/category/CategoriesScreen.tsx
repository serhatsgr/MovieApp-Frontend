import React, { useEffect, useState, useCallback } from 'react';
import { View, FlatList, Text, StyleSheet, TouchableOpacity, ActivityIndicator, SafeAreaView, StatusBar, Dimensions } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CategoryStackParamList } from '../../navigation/types';
import categoryService from '../../services/categoryService';
import { DtoCategory } from '../../models/category';
import { useAuth } from '../../hooks/useAuth';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');
const COLUMN_COUNT = 2;
const CARD_WIDTH = (width - 48) / COLUMN_COUNT; // 16px padding * 3 boşluk

const CategoriesScreen = () => {
  const [categories, setCategories] = useState<DtoCategory[]>([]);
  const [loading, setLoading] = useState(true);
  
  const navigation = useNavigation<NativeStackNavigationProp<CategoryStackParamList>>();
  const { isAdmin } = useAuth();

  useFocusEffect(
    useCallback(() => {
      loadCategories();
    }, [])
  );

  useEffect(() => {
    if (isAdmin) {
      navigation.setOptions({
        headerRight: () => (
          <TouchableOpacity onPress={() => navigation.navigate('AddCategory')} style={{ marginRight: 10 }}>
            <Ionicons name="add-circle" size={28} color="#E50914" />
          </TouchableOpacity>
        ),
      });
    }
  }, [isAdmin, navigation]);

  const loadCategories = async () => {
    if (categories.length === 0) setLoading(true);
    try {
      const response = await categoryService.getAllCategories();
      setCategories(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: DtoCategory }) => (
    <TouchableOpacity 
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => navigation.navigate('CategoryMovies', { categoryId: item.id, categoryName: item.name })}
    >
      <LinearGradient colors={['#333', '#111']} style={styles.cardGradient}>
        <View style={styles.iconContainer}>
          <Ionicons name="film-outline" size={32} color="#E50914" />
        </View>
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.cardCount}>
            {item.filmSummaries ? `${item.filmSummaries.length} İçerik` : '0 İçerik'}
          </Text>
        </View>
      </LinearGradient>

      {isAdmin && (
        <TouchableOpacity 
          style={styles.editButton}
          onPress={() => navigation.navigate('EditCategory', {
            categoryId: item.id,
            currentName: item.name,
            currentDesc: item.description
          })}
        >
          <Ionicons name="pencil" size={16} color="#FFF" />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );

  if(loading) return <View style={styles.center}><ActivityIndicator size="large" color="#E50914" /></View>;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        numColumns={COLUMN_COUNT}
        contentContainerStyle={styles.list}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' },
  list: { padding: 16 },
  columnWrapper: { justifyContent: 'space-between', marginBottom: 16 },
  
  card: {
    width: CARD_WIDTH,
    height: 140,
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  cardGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#333'
  },
  iconContainer: {
    marginBottom: 10,
    width: 50, height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center', 
    alignItems: 'center'
  },
  cardContent: { alignItems: 'center' },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#FFF', textAlign: 'center' },
  cardCount: { fontSize: 12, color: '#B3B3B3', marginTop: 4 },

  editButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 6,
    borderRadius: 20
  }
});

export default CategoriesScreen;