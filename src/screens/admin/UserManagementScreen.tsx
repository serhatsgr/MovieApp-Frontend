import React, { useState, useCallback } from 'react';
import { View, FlatList, Text, StyleSheet, TouchableOpacity, ActivityIndicator, SafeAreaView } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import adminService, { UserDto } from '../../services/adminService';
import { Ionicons } from '@expo/vector-icons';

const UserManagementScreen = () => {
  const [users, setUsers] = useState<UserDto[]>([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation<any>();

  const fetchUsers = async () => {
    try {
      const res = await adminService.getAllUsers();
      setUsers(res.data);
    } catch (error) {
      console.log("Liste yenilenirken hata oluştu:", error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchUsers();
    }, [])
  );

  const renderItem = ({ item }: { item: UserDto }) => (
    <TouchableOpacity 
      style={[styles.card, !item.isEnabled && styles.bannedCard]} 
      onPress={() => navigation.navigate('UserDetails', { userId: item.id })}
      activeOpacity={0.7}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{item.username.charAt(0).toUpperCase()}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.username}>{item.username}</Text>
        <Text style={styles.email}>{item.email}</Text>
        <View style={styles.roleContainer}>
            <Text style={styles.role}>
                {item.roles.includes("ROLE_ADMIN") ? "YÖNETİCİ" : "KULLANICI"}
            </Text>
            {!item.isEnabled && <Text style={styles.bannedTag}>BANLI</Text>}
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#666" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {loading ? <ActivityIndicator size="large" color="#E50914" style={{marginTop: 50}} /> : (
        <FlatList 
            data={users} 
            renderItem={renderItem} 
            keyExtractor={item => item.id.toString()} 
            contentContainerStyle={styles.list}
            refreshing={loading}
            onRefresh={fetchUsers}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  list: { padding: 16 },
  
  card: {
    backgroundColor: '#1E1E1E', 
    padding: 16, 
    borderRadius: 8, 
    marginBottom: 12,
    flexDirection: 'row', 
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#46d369' // Active Green
  },
  bannedCard: {
    borderLeftColor: '#E50914', // Banned Red
    opacity: 0.8
  },
  
  avatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: '#333', justifyContent: 'center', alignItems: 'center',
    marginRight: 12
  },
  avatarText: { color: '#FFF', fontWeight: 'bold', fontSize: 18 },
  
  info: { flex: 1 },
  username: { fontSize: 16, fontWeight: 'bold', color: '#FFF' },
  email: { color: '#999', fontSize: 12, marginBottom: 4 },
  
  roleContainer: { flexDirection: 'row', gap: 8 },
  role: { fontSize: 10, color: '#46d369', fontWeight: 'bold', letterSpacing: 0.5 },
  bannedTag: { fontSize: 10, color: '#E50914', fontWeight: 'bold' }
});

export default UserManagementScreen;