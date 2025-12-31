import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';

import { RootState } from '../../store/store';
import { clearResetState } from '../../store/slices/authSlice';
import authService from '../../services/authService';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { showError, showSuccess } from '../../services/notificationService';

const PasswordResetScreen = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const { resetToken } = useSelector((state: RootState) => state.auth);

 const handleReset = async () => {
  if (password !== confirmPassword) {
    showError("Şifreler uyuşmuyor.", "Hata");
    return;
  }

  if (password.length < 12) {
    showError("Şifre en az 12 karakter olmalı.", "Hata");
    return;
  }

  setLoading(true);

  try {
    await authService.resetPassword(resetToken!, password, confirmPassword);

    showSuccess("Şifreniz başarıyla güncellendi. Giriş yapabilirsiniz.", "Başarılı");

    setTimeout(() => {
      dispatch(clearResetState());
      navigation.navigate("Login");
    }, 800);

  } catch (error: any) {
    console.log("Reset password error:", error.message);
  } finally {
    setLoading(false);
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.content}>
        
        <View style={styles.header}>
            <View style={styles.iconCircle}>
                <Ionicons name="key-outline" size={40} color="#E50914" />
            </View>
            <Text style={styles.title}>Yeni Şifre Belirle</Text>
            <Text style={styles.subtitle}>
                Lütfen hesabınız için güvenli ve yeni bir şifre giriniz.
            </Text>
        </View>
      
        <View style={styles.form}>
            <CustomInput 
                label="Yeni Şifre" 
                value={password} 
                onChangeText={setPassword} 
                secureTextEntry 
                placeholder="******"
            />
            <CustomInput 
                label="Şifre Tekrar" 
                value={confirmPassword} 
                onChangeText={setConfirmPassword} 
                secureTextEntry 
                placeholder="******"
            />
            <View style={styles.buttonContainer}>
                <CustomButton title="Şifreyi Sıfırla" onPress={handleReset} loading={loading} variant="primary" />
            </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  content: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  header: { alignItems: 'center', marginBottom: 40 },
  iconCircle: {
      width: 80, height: 80, borderRadius: 40,
      backgroundColor: 'rgba(229, 9, 20, 0.1)',
      justifyContent: 'center', alignItems: 'center',
      marginBottom: 20,
      borderWidth: 1, borderColor: 'rgba(229, 9, 20, 0.3)'
  },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFF', marginBottom: 10 },
  subtitle: { fontSize: 14, color: '#B3B3B3', textAlign: 'center', lineHeight: 22, paddingHorizontal: 20 },
  form: { width: '100%' },
  buttonContainer: { marginTop: 20 }
});

export default PasswordResetScreen;