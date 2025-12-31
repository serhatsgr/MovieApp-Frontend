import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';

import { setResetEmail } from '../../store/slices/authSlice';
import authService from '../../services/authService';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { showError, showSuccess } from '../../services/notificationService';

const ForgotPasswordScreen = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();

 const handleSendCode = async () => {
  if (!email) {
    showError("Lütfen e-posta adresinizi giriniz.", "Uyarı");
    return;
  }

  setLoading(true);

  try {
    await authService.forgotPassword(email);
    dispatch(setResetEmail(email));

    showSuccess("Doğrulama kodu gönderildi.", "Başarılı");

    setTimeout(() => {
      navigation.navigate("VerifyCode");
    }, 1200);

  } catch (error: any) {
    console.log("Forgot password error:", error.message);
  } finally {
    setLoading(false);
  }
};
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.content}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>

        <View style={styles.header}>
            <Ionicons name="lock-closed-outline" size={60} color="#E50914" />
            <Text style={styles.title}>Şifreni Sıfırla</Text>
            <Text style={styles.subtitle}>Hesabınıza bağlı e-posta adresini girin, size bir kod gönderelim.</Text>
        </View>
      
        <View style={styles.form}>
            <CustomInput 
                label="E-Posta Adresi" 
                value={email} 
                onChangeText={setEmail} 
                keyboardType="email-address" 
                autoCapitalize="none" 
                placeholder="ornek@mail.com"
            />
            
            <View style={{ marginTop: 10 }}>
                <CustomButton title="Kod Gönder" onPress={handleSendCode} loading={loading} />
            </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  content: { flex: 1, padding: 24 },
  backBtn: { marginBottom: 20 },
  header: { alignItems: 'center', marginBottom: 40 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FFF', marginTop: 20, marginBottom: 10 },
  subtitle: { fontSize: 14, color: '#B3B3B3', textAlign: 'center', lineHeight: 20 },
  form: { width: '100%' }
});

export default ForgotPasswordScreen;