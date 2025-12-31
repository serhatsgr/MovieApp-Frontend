import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; // DÜZELTME: Bu kütüphane çentik sorununu çözer
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const AboutScreen = () => {
  const navigation = useNavigation();

  const handleEmail = () => {
    Linking.openURL('mailto:movieapp808@gmail.com');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <View style={styles.titleContainer}>
            <Text style={styles.headerTitle} numberOfLines={1}>Hakkında</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Ionicons name="film" size={80} color="#E50914" style={{ marginBottom: 24 }} />
        
        <Text style={styles.description}>
          MovieApp, film ve dizi severler için özel olarak tasarlanmış, içerikleri kolayca keşfetmenizi sağlayan modern bir platformdur.
        </Text>

        <View style={styles.contactContainer}>
            <Text style={styles.contactLabel}>İletişim</Text>
            <TouchableOpacity onPress={handleEmail}>
                <Text style={styles.email}>movieapp808@gmail.com</Text>
            </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  
  header: { 
      flexDirection: 'row', alignItems: 'center', 
      padding: 16, borderBottomWidth: 1, borderBottomColor: '#1E1E1E',
      height: 60
  },
  backButton: { marginRight: 16 },
  titleContainer: { flex: 1 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFF' },
  
  content: { 
      flex: 1, 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: 32
  },
  
  description: { 
      color: '#B3B3B3', 
      fontSize: 16, 
      textAlign: 'center', 
      marginBottom: 50,
      lineHeight: 24 
  },
  
  contactContainer: { alignItems: 'center' },
  contactLabel: { 
      color: '#666', 
      fontSize: 14, 
      marginBottom: 8,
      textTransform: 'uppercase',
      letterSpacing: 1
  },
  email: { 
      color: '#E50914', 
      fontSize: 20, 
      fontWeight: 'bold'
  }
});

export default AboutScreen;