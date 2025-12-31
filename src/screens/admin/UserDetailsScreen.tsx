import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, SafeAreaView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import adminService, { UserDto } from '../../services/adminService';
import CustomButton from '../../components/CustomButton';
import { Ionicons } from '@expo/vector-icons';
import CustomAlert from '../../components/CustomAlert';

const UserDetailsScreen = () => {
  const route = useRoute<any>();
  const navigation = useNavigation();
  const userId = route.params?.userId;
  
  const [user, setUser] = useState<UserDto | null>(null);
  const [loading, setLoading] = useState(true);
  
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertConfig, setAlertConfig] = useState({
    title: '', message: '', onConfirm: () => {}, type: 'info' as 'info' | 'danger', confirmText: 'Evet'
  });

  const showAlert = (title: string, message: string, onConfirm: () => void, type: 'info' | 'danger' = 'info', confirmText = 'Evet') => {
    setAlertConfig({ title, message, onConfirm, type, confirmText });
    setAlertVisible(true);
  };

  const fetchUser = async () => {
    try {
      const res = await adminService.getUserById(userId);
      setUser(res.data);
    } catch (error) {
      navigation.goBack();
    } finally { setLoading(false); }
  };

  useEffect(() => {
    if (userId) fetchUser();
    else navigation.goBack();
  }, [userId]);

  const handleBan = () => {
    const action = user?.isEnabled ? "Banla" : "Banı Kaldır";
    showAlert(
        `${action}`,
        `Bu kullanıcının erişim durumunu değiştirmek üzeresiniz.`,
        async () => {
            setAlertVisible(false);
            try { await adminService.toggleBanUser(userId); fetchUser(); } catch (e) {}
        },
        user?.isEnabled ? 'danger' : 'info',
        action
    );
  };

  const handleChangeRole = () => {
    showAlert(
        "Yetki Değişimi",
        "Kullanıcının yetki seviyesini değiştirmek istediğinize emin misiniz?",
        async () => {
            setAlertVisible(false);
            try { await adminService.toggleUserRole(userId); fetchUser(); } catch (e) {}
        },
        'danger',
        'Değiştir'
    );
  };

  const handleDelete = () => {
    showAlert(
        "Kullanıcıyı Sil",
        "Bu işlem geri alınamaz! Kullanıcı veritabanından tamamen silinecek.",
        async () => {
            setAlertVisible(false);
            try { await adminService.deleteUser(userId); navigation.goBack(); } catch (e) {}
        },
        'danger',
        'Sil'
    );
  };

  if (loading || !user) return <View style={styles.center}><ActivityIndicator size="large" color="#E50914"/></View>;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileHeader}>
            <View style={styles.avatar}>
                <Text style={styles.avatarText}>{user.username?.[0]?.toUpperCase() || 'U'}</Text>
            </View>
            <Text style={styles.headerUsername}>{user.username}</Text>
            <Text style={styles.headerEmail}>{user.email}</Text>
            <View style={[styles.badge, user.isEnabled ? styles.activeBadge : styles.bannedBadge]}>
                <Text style={styles.badgeText}>{user.isEnabled ? 'AKTİF' : 'BANLI'}</Text>
            </View>
        </View>

        <View style={styles.infoCard}>
            <InfoRow icon="shield-checkmark" label="Yetki" value={user.roles.join(', ')} />
            <InfoRow icon="mail" label="E-Posta" value={user.email} />
            <InfoRow icon="id-card" label="ID" value={`#${user.id}`} />
        </View>

        <View style={styles.actions}>
            <CustomButton 
                title={user.isEnabled ? "Kullanıcıyı Banla" : "Banı Kaldır"} 
                onPress={handleBan} 
                variant="outline" 
            />
            <CustomButton 
                title="Yetkiyi Değiştir (Admin/User)" 
                onPress={handleChangeRole} 
                variant="primary" 
            />
            <CustomButton 
                title="Hesabı Kalıcı Sil" 
                onPress={handleDelete} 
                variant="danger" 
            />
        </View>
      </ScrollView>

      <CustomAlert 
        visible={alertVisible}
        title={alertConfig.title}
        message={alertConfig.message}
        onCancel={() => setAlertVisible(false)}
        onConfirm={alertConfig.onConfirm}
        type={alertConfig.type}
        confirmText={alertConfig.confirmText}
      />
    </SafeAreaView>
  );
};

const InfoRow = ({ icon, label, value }: any) => (
    <View style={styles.row}>
        <View style={styles.rowLeft}>
            <Ionicons name={icon} size={20} color="#666" />
            <Text style={styles.label}>{label}</Text>
        </View>
        <Text style={styles.value}>{value}</Text>
    </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' },
  content: { padding: 20 },
  profileHeader: { alignItems: 'center', marginBottom: 30 },
  avatar: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#333', justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  avatarText: { fontSize: 40, fontWeight: 'bold', color: '#FFF' },
  headerUsername: { fontSize: 24, fontWeight: 'bold', color: '#FFF' },
  headerEmail: { fontSize: 14, color: '#999', marginTop: 4 },
  badge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12, marginTop: 12 },
  activeBadge: { backgroundColor: 'rgba(70, 211, 105, 0.2)' },
  bannedBadge: { backgroundColor: 'rgba(229, 9, 20, 0.2)' },
  badgeText: { fontSize: 12, fontWeight: 'bold', color: '#FFF' },
  infoCard: { backgroundColor: '#1E1E1E', borderRadius: 12, padding: 20, marginBottom: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#333' },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  label: { color: '#999', fontSize: 14 },
  value: { color: '#FFF', fontSize: 14, fontWeight: '600' },
  actions: { gap: 10 }
});

export default UserDetailsScreen;