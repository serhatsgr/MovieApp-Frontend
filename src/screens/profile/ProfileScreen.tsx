import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { AppDispatch } from '../../store/store';
import { logoutUser } from '../../store/slices/authSlice';
import userService from '../../services/userService';
import { useAuth } from '../../hooks/useAuth';
import { ProfileStackParamList } from '../../navigation/types';
import { showError } from '../../services/notificationService';
import CustomAlert from '../../components/CustomAlert'; // YENİ BİLEŞEN

const ProfileScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { username, role } = useAuth();
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertConfig, setAlertConfig] = useState({
    title: '',
    message: '',
    onConfirm: () => {},
    confirmText: 'Evet',
    type: 'info' as 'info' | 'danger'
  });

  const showAlert = (title: string, message: string, onConfirm: () => void, type: 'info' | 'danger' = 'info', confirmText = 'Evet') => {
    setAlertConfig({ title, message, onConfirm, type, confirmText });
    setAlertVisible(true);
  };

  const handleLogout = () => {
    showAlert(
      "Çıkış Yap", 
      "Hesabınızdan çıkış yapmak istediğinize emin misiniz?", 
      () => {
        setAlertVisible(false);
        dispatch(logoutUser());
      },
      'danger',
      'Çıkış Yap'
    );
  };

  const handleDeleteAccount = () => {
    showAlert(
      "Hesabı Sil", 
      "Bu işlem geri alınamaz! Hesabınız ve tüm verileriniz kalıcı olarak silinecektir.", 
      async () => {
        setAlertVisible(false);
        try {
          await userService.deleteAccount();
          dispatch(logoutUser());
        } catch (e) {
          console.log("Delete account failed");
        }
      },
      'danger',
      'Hesabı Sil'
    );
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Image 
            source={{ uri: `https://ui-avatars.com/api/?name=${username}&background=E50914&color=fff` }} 
            style={styles.avatar} 
        />
        <Text style={styles.name}>{username}</Text>
        <Text style={styles.role}>{role === 'ROLE_ADMIN' ? 'Admin' : 'Üye'}</Text>
      </View>

      <View style={styles.section}>
        <MenuItem icon="person" title="Profili Düzenle" onPress={() => navigation.navigate('EditProfile')} />
        <MenuItem icon="heart" title="Favorilerim" onPress={() => navigation.navigate('Favorites')} />
        <MenuItem icon="eye" title="İzleme Listem" onPress={() => navigation.navigate('Watched')} />
        <MenuItem icon="information-circle" title="Hakkında" onPress={() => navigation.navigate('About')} />
      </View>

      <View style={styles.footer}>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
            <Text style={styles.logoutText}>Oturumu Kapat</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleDeleteAccount}>
            <Text style={styles.deleteText}>Hesabı Sil</Text>
        </TouchableOpacity>
      </View>

      <CustomAlert 
        visible={alertVisible}
        title={alertConfig.title}
        message={alertConfig.message}
        onCancel={() => setAlertVisible(false)}
        onConfirm={alertConfig.onConfirm}
        confirmText={alertConfig.confirmText}
        type={alertConfig.type}
      />
    </ScrollView>
  );
};

const MenuItem = ({ icon, title, onPress }: any) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
        <View style={styles.menuLeft}>
            <Ionicons name={icon} size={24} color="#B3B3B3" />
            <Text style={styles.menuText}>{title}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#666" />
    </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { alignItems: 'center', paddingVertical: 40 },
  avatar: { width: 100, height: 100, borderRadius: 4, marginBottom: 15 },
  name: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  role: { color: '#666', marginTop: 4, fontSize: 12 },
  section: { backgroundColor: '#1E1E1E', marginHorizontal: 16, borderRadius: 8, overflow: 'hidden' },
  menuItem: { 
      padding: 16, 
      borderBottomWidth: 1, 
      borderBottomColor: '#2a2a2a',
      flexDirection: 'row', 
      justifyContent: 'space-between',
      alignItems: 'center'
  },
  menuLeft: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  menuText: { fontSize: 16, color: '#fff' },
  footer: { padding: 20, alignItems: 'center', marginTop: 20 },
  logoutBtn: { width: '100%', alignItems: 'center', padding: 15, borderTopWidth: 1, borderTopColor: '#333' },
  logoutText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  deleteText: { color: '#666', fontSize: 12, marginTop: 20 }
});

export default ProfileScreen;