import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDispatch, useSelector } from 'react-redux';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';

import { AppDispatch, RootState } from '../../store/store';
import { loginUser, loginWithGoogle } from '../../store/slices/authSlice';
import { AuthStackParamList } from '../../navigation/types';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import GoogleLoginButton from '../../components/GoogleLoginButton';
import { showError } from '../../services/notificationService';

const LoginScreen = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: '797288265645-jjiihv24odeh6vnd6pcqbrkian2nabr2.apps.googleusercontent.com', 
    });
  }, []);

  const handleLogin = async () => {
    if (!username || !password) {
      showError('Lütfen tüm alanları doldurun.', 'Eksik Bilgi');
      return;
    }
    
    await dispatch(loginUser({ username, password }));
  };

  const handleGoogleBtnPress = async () => {
    setIsGoogleLoading(true);
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      const idToken = userInfo.data?.idToken;

      if (idToken) {
        await dispatch(loginWithGoogle(idToken));
      } else {
       showError('Hata', 'Google ID Token alınamadı.');
      }
    } catch (error: any) {
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        console.log("Kullanıcı girişi iptal etti");
      } else if (error.code === statusCodes.IN_PROGRESS) {
        console.log("Giriş işlemi devam ediyor");
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        showError("Hata", "Google Play Hizmetleri güncel değil.");
      } else {
        showError("Hata", "Google girişi başarısız.");
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>MOVIE<Text style={styles.titleAccent}>APP</Text></Text>
          <Text style={styles.subtitle}>Sınırsız içerik için giriş yap!</Text>
        </View>

        <View style={styles.form}>
          <CustomInput 
            label="Kullanıcı Adı" 
            value={username} 
            onChangeText={setUsername} 
            placeholder="Kullanıcı adınızı girin"
            autoCapitalize="none"
          />
          <CustomInput 
            label="Şifre" 
            value={password} 
            onChangeText={setPassword} 
            secureTextEntry 
            placeholder="******"
          />
          
          <TouchableOpacity 
            style={styles.forgotPasswordContainer}
            onPress={() => navigation.navigate('ForgotPassword')}
          >
            <Text style={styles.forgotPasswordText}>Şifremi unuttum</Text>
          </TouchableOpacity>
          
          <View style={styles.buttonContainer}>
            <CustomButton 
              title="Giriş Yap" 
              onPress={handleLogin} 
              loading={loading && !isGoogleLoading} 
            />
          </View>

          <View style={styles.socialContainer}>
              <View style={styles.dividerContainer}>
                  <View style={styles.line} />
                  <Text style={styles.orText}>VEYA</Text>
                  <View style={styles.line} />
              </View>
              <GoogleLoginButton 
                  onPress={handleGoogleBtnPress} 
                  loading={isGoogleLoading} 
              />
          </View>

          <TouchableOpacity 
            style={styles.registerLink} 
            onPress={() => navigation.navigate('Register')}
          >
            <Text style={styles.registerText}>MovieApp'te yeni misin? <Text style={styles.registerBold}>Şimdi kaydol.</Text></Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  content: { flex: 1, justifyContent: 'center', padding: 24 },
  header: { alignItems: 'flex-start', marginBottom: 40 },
  title: { fontSize: 40, fontWeight: '900', color: '#fff', letterSpacing: -1 },
  titleAccent: { color: '#E50914' },
  subtitle: { fontSize: 16, color: '#B3B3B3', marginTop: 8 },
  form: { width: '100%' },
  forgotPasswordContainer: { alignItems: 'flex-end', marginBottom: 24 },
  forgotPasswordText: { color: '#B3B3B3', fontSize: 13 },
  buttonContainer: { marginBottom: 12 },
  socialContainer: { marginTop: 20 },
  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  line: { flex: 1, height: 1, backgroundColor: '#333' },
  orText: { color: '#666', marginHorizontal: 10, fontSize: 12 },
  registerLink: { marginTop: 30, alignItems: 'center' },
  registerText: { color: '#737373', fontSize: 15 },
  registerBold: { color: '#fff', fontWeight: 'bold' },
});

export default LoginScreen;