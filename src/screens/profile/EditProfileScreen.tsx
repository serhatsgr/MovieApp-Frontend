import React, { useEffect } from 'react';
import { 
  View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, SafeAreaView 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { AppDispatch, RootState } from '../../store/store';
import { updateUserInfo } from '../../store/slices/authSlice';
import { useAuth } from '../../hooks/useAuth';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { showSuccess } from '../../services/notificationService';

const profileSchema = yup.object().shape({
  username: yup.string().required('Kullanıcı adı zorunludur').min(3, 'En az 3 karakter'),
  email: yup.string().required('Email zorunludur').email('Geçerli email giriniz')
});

type FormData = { username: string; email: string; };

const EditProfileScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch<AppDispatch>();
  const { username } = useAuth(); 
  const { loading } = useSelector((state: RootState) => state.auth);

  const { control, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    resolver: yupResolver(profileSchema),
    defaultValues: { username: '', email: '' }
  });

  useEffect(() => {
    if (username) setValue('username', username);
  }, [username]);

  const onSubmit = async (data: FormData) => {
    const result = await dispatch(updateUserInfo(data));
    if (updateUserInfo.fulfilled.match(result)) {
      showSuccess('Profil güncellendi.');
      navigation.goBack();
    } else {
      console.log('Profile update failed:', result.payload);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          
          <View style={styles.avatarSection}>
            <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarText}>{username?.charAt(0).toUpperCase()}</Text>
            </View>
            <Text style={styles.changePhotoText}>Profil Fotoğrafı</Text>
          </View>

          <View style={styles.form}>
            <Controller
                control={control}
                name="username"
                render={({ field: { onChange, onBlur, value } }) => (
                    <CustomInput 
                        label="Kullanıcı Adı" 
                        value={value} 
                        onChangeText={onChange} 
                        onBlur={onBlur} 
                        error={errors.username?.message}
                    />
                )}
            />

            <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                    <CustomInput 
                        label="E-Posta Adresi" 
                        value={value} 
                        onChangeText={onChange} 
                        onBlur={onBlur} 
                        error={errors.email?.message}
                        placeholder="Yeni e-posta adresiniz"
                    />
                )}
            />

            <View style={{ marginTop: 20 }}>
                <CustomButton title="Değişiklikleri Kaydet" onPress={handleSubmit(onSubmit)} loading={loading} />
                <CustomButton title="İptal" onPress={() => navigation.goBack()} variant="outline" />
            </View>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  scrollContent: { padding: 24 },
  avatarSection: { alignItems: 'center', marginBottom: 30 },
  avatarPlaceholder: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: '#1E1E1E', justifyContent: 'center', alignItems: 'center',
    borderWidth: 2, borderColor: '#E50914', marginBottom: 15
  },
  avatarText: { fontSize: 40, fontWeight: 'bold', color: '#E50914' },
  changePhotoText: { color: '#B3B3B3', fontSize: 14 },
  form: { width: '100%' }
});

export default EditProfileScreen;