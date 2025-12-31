import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/types';
import authService from '../../services/authService';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { Ionicons } from '@expo/vector-icons';
import { showError, showSuccess } from '../../services/notificationService';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>;

const RegisterScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!username || !email || !password || !confirmPassword) {
      showError('Lütfen tüm alanları doldurunuz.');
      return;
    }

    if (password !== confirmPassword) {
      showError('Şifreler birbiriyle uyuşmuyor.');
      return;
    }

    setLoading(true);
    try {
      await authService.register({
        username,
        email,
        password,
        authorities: ["ROLE_USER"]
      });

      showSuccess('Kayıt başarılı! Giriş yapabilirsiniz.');
      navigation.navigate('Login');

    } catch (error) {
      console.log('Register Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.title}>Aramıza Katıl</Text>
          <Text style={styles.subtitle}>Sınırsız içerik dünyasına adım atın.</Text>
        </View>
        
        <View style={styles.form}>
          <CustomInput 
            label="Kullanıcı Adı" 
            value={username} 
            onChangeText={setUsername} 
            placeholder="Kullanıcı adınızı belirleyin" 
            placeholderTextColor="#666"
            autoCapitalize="none"
          />
          <CustomInput 
            label="E-Posta" 
            value={email} 
            onChangeText={setEmail} 
            keyboardType="email-address" 
            placeholder="ornek@mail.com" 
            autoCapitalize="none" 
            placeholderTextColor="#666"
          />
          <CustomInput 
            label="Şifre" 
            value={password} 
            onChangeText={setPassword} 
            secureTextEntry 
            placeholder="En az 12 karakter" 
            placeholderTextColor="#666"
          />
          <CustomInput 
            label="Şifre Tekrar" 
            value={confirmPassword} 
            onChangeText={setConfirmPassword} 
            secureTextEntry 
            placeholder="Şifrenizi tekrar girin" 
            placeholderTextColor="#666"
          />

          <View style={styles.buttonContainer}>
            <CustomButton title="Kayıt Ol" onPress={handleRegister} loading={loading} variant="primary" />
          </View>
          
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.loginLink}>
            <Text style={styles.loginText}>Zaten hesabın var mı? <Text style={styles.loginBold}>Giriş Yap</Text></Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#000000' },
  scrollContent: { flexGrow: 1, padding: 24, paddingBottom: 40 },
  backButton: { marginBottom: 20, alignSelf: 'flex-start' },
  header: { marginBottom: 30 },
  title: { fontSize: 32, fontWeight: '900', color: '#FFF', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#B3B3B3' },
  form: { width: '100%' },
  buttonContainer: { marginTop: 20, marginBottom: 15 },
  loginLink: { alignItems: 'center', padding: 10 },
  loginText: { color: '#737373', fontSize: 15 },
  loginBold: { color: '#FFF', fontWeight: 'bold' }
});

export default RegisterScreen;