import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const AdminHomeScreen = () => {
  const navigation = useNavigation<any>();

  const menuItems = [
    { 
      title: 'Kullanıcı Yönetimi', 
      subtitle: 'Üyeleri düzenle, banla veya sil',
      icon: 'people', 
      color: '#46d369', // Netflix green
      onPress: () => navigation.navigate('UserManagement') 
    },
    { 
      title: 'Kategori Yönetimi', 
      subtitle: 'İçerik kategorilerini düzenle',
      icon: 'grid', 
      color: '#E50914', // Netflix red
      onPress: () => navigation.navigate('CategoryStack', { screen: 'Categories' }) 
    }, 
    { 
      title: 'İçerik Yönetimi', 
      subtitle: 'Yeni içerik ekle veya düzenle',
      icon: 'film', 
      color: '#2196F3', // Blue
      onPress: () => navigation.navigate('HomeStack', { screen: 'MovieList' }) 
    }, 
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.header}>Yönetim Paneli</Text>
        
        <View style={styles.grid}>
          {menuItems.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.card} 
              activeOpacity={0.8}
              onPress={item.onPress}
            >
              <View style={[styles.iconContainer, { backgroundColor: item.color + '20' }]}>
                <Ionicons name={item.icon as any} size={32} color={item.color} />
              </View>
              <View style={styles.cardTextContainer}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  content: { padding: 20 },
  header: { fontSize: 28, fontWeight: 'bold', color: '#FFF', marginBottom: 30 },
  grid: { gap: 16 },
  
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333'
  },
  iconContainer: {
    width: 50, height: 50,
    borderRadius: 25,
    justifyContent: 'center', alignItems: 'center',
    marginRight: 16
  },
  cardTextContainer: { flex: 1 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFF', marginBottom: 4 },
  cardSubtitle: { fontSize: 12, color: '#B3B3B3' }
});

export default AdminHomeScreen;