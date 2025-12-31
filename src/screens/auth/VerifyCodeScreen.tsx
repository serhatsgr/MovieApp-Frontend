import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';

import { RootState } from '../../store/store';
import { setResetToken } from '../../store/slices/authSlice';
import authService from '../../services/authService';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { showError, showSuccess } from '../../services/notificationService';

const VerifyCodeScreen = () => {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(150); 
  const [canResend, setCanResend] = useState(false);

  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const { resetEmail } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (timeLeft <= 0) {
      setCanResend(true);
      return;
    }
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

 const handleVerify = async () => {
  if (!otp) {
    showError("Lütfen kodu giriniz.", "Hata");
    return;
  }

  setLoading(true);

  try {
    const response = await authService.verifyOtp(resetEmail!, otp);
    dispatch(setResetToken(response.data));

    showSuccess("Kod doğrulandı.", "Başarılı");

    setTimeout(() => {
      navigation.navigate("PasswordReset");
    }, 800);

  } catch (error: any) {
    console.log("Verify error:", error.message);
  } finally {
    setLoading(false);
  }
};

const handleResend = async () => {
  setLoading(true);

  try {
    await authService.forgotPassword(resetEmail!);

    setTimeLeft(150);
    setCanResend(false);
    setOtp("");

    showSuccess("Yeni kod gönderildi.", "Başarılı");

  } catch (error: any) {
    console.log("Resend error:", error.message);
  } finally {
    setLoading(false);
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.content}>
        <View style={styles.header}>
            <Ionicons name="shield-checkmark-outline" size={50} color="#E50914" />
            <Text style={styles.title}>Kodu Doğrula</Text>
            <Text style={styles.subtitle}>
                <Text style={{color: '#FFF', fontWeight: 'bold'}}>{resetEmail}</Text> adresine gönderilen 6 haneli kodu girin.
            </Text>
        </View>

        <View style={styles.timerContainer}>
            <Text style={[styles.timerText, timeLeft <= 30 && styles.timerWarning]}>
                {formatTime(timeLeft)}
            </Text>
            <Text style={styles.timerLabel}>Kalan Süre</Text>
        </View>

        <CustomInput 
            label="Doğrulama Kodu" 
            value={otp} 
            onChangeText={setOtp} 
            keyboardType="number-pad" 
            placeholder="123456"
            maxLength={6}
            style={styles.codeInput}
        />
      
        {!canResend ? (
            <CustomButton title="Doğrula" onPress={handleVerify} loading={loading} />
        ) : (
            <View style={styles.resendContainer}>
                <Text style={styles.expiredText}>Süre doldu.</Text>
                <TouchableOpacity onPress={handleResend}>
                    <Text style={styles.resendLink}>Yeni Kod Gönder</Text>
                </TouchableOpacity>
            </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  content: { flex: 1, padding: 24, justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 30 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#FFF', marginTop: 15, marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#B3B3B3', textAlign: 'center', lineHeight: 20 },
  timerContainer: { alignItems: 'center', marginBottom: 30 },
  timerText: { fontSize: 40, fontWeight: '300', color: '#FFF', letterSpacing: 2 },
  timerLabel: { fontSize: 12, color: '#666', marginTop: 4, textTransform: 'uppercase' },
  timerWarning: { color: '#E50914' },
  codeInput: { textAlign: 'center', letterSpacing: 5, fontSize: 24, paddingVertical: 12 },
  resendContainer: { alignItems: 'center', marginTop: 20 },
  expiredText: { color: '#666', marginBottom: 5 },
  resendLink: { color: '#E50914', fontWeight: 'bold', fontSize: 16 }
});

export default VerifyCodeScreen;