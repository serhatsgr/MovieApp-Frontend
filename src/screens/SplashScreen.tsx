import React from 'react';
import { View, Text, StyleSheet, Image, ActivityIndicator, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <View style={styles.textContainer}>
        <Text style={styles.logoText}>MOVIE</Text>
        <Text style={styles.logoTextAccent}>APP</Text>
      </View>

      <View style={styles.indicatorContainer}>
          <ActivityIndicator size="large" color="#E50914" />
          <Text style={styles.loadingText}>Yükleniyor...</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000', // app.json ile aynı arka plan rengi
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: width * 0.5,
    height: width * 0.5,
    marginBottom: 50,
  },
  textContainer: {
    flexDirection: 'row',
    marginBottom: 50,
  },
  logoText: {
    fontSize: 40,
    fontWeight: '900',
    color: '#FFF',
    letterSpacing: 2
  },
  logoTextAccent: {
    fontSize: 40,
    fontWeight: '900',
    color: '#E50914', // Netflix kırmızısı
    letterSpacing: 2
  },
  indicatorContainer: {
    position: 'absolute',
    bottom: 100,
    alignItems: 'center',
    gap: 10
  },
  loadingText: {
    color: '#666',
    fontSize: 12
  }
});

export default SplashScreen;