import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, SafeAreaView, Text } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { CategoryStackParamList } from '../../navigation/types';
import categoryService from '../../services/categoryService';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { showSuccess } from '../../services/notificationService';
import CustomAlert from '../../components/CustomAlert'; // YENİ

const EditCategoryScreen = () => {
  const route = useRoute<RouteProp<CategoryStackParamList, 'EditCategory'>>();
  const navigation = useNavigation<any>();
  const { categoryId, currentName, currentDesc } = route.params;

  const [name, setName] = useState(currentName);
  const [description, setDescription] = useState(currentDesc);
  const [loading, setLoading] = useState(false);
  const [alertVisible, setAlertVisible] = useState(false);

  const handleUpdate = async () => {
    if (!name.trim()) {
      return;
    }
    
    setLoading(true);
    try {
      await categoryService.updateCategory(categoryId, { name, description });
      showSuccess("Kategori güncellendi.");
      navigation.goBack();
    } catch (error: any) {
      console.log("Update error:", error.message);
    } finally { 
      setLoading(false); 
    }
  };

  const handleDeletePress = () => {
    setAlertVisible(true);
  };

  const confirmDelete = async () => {
    setAlertVisible(false);
    setLoading(true);
    try {
      await categoryService.deleteCategory(categoryId);
      showSuccess("Kategori ve filmler başarıyla silindi.");
      navigation.goBack();
    } catch (error: any) {
      console.log("Delete error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.headerTitle}>Kategori Düzenle</Text>
        <CustomInput label="Kategori Adı" value={name} onChangeText={setName} />
        <CustomInput label="Açıklama" value={description} onChangeText={setDescription} multiline numberOfLines={3} />
        
        <View style={styles.btnContainer}>
            <CustomButton title="Güncelle" onPress={handleUpdate} loading={loading} />
            
            <View style={styles.deleteContainer}>
                <CustomButton 
                    title="Kategoriyi ve Filmleri Sil" 
                    onPress={handleDeletePress} 
                    loading={loading} 
                    variant="danger" 
                />
            </View>
        </View>
      </ScrollView>

      <CustomAlert 
        visible={alertVisible}
        title="Kategoriyi Sil"
        message="DİKKAT: Bu kategoriyi silerseniz, bu kategoriye ait TÜM FİLMLER de silinecektir! Bu işlem geri alınamaz."
        onCancel={() => setAlertVisible(false)}
        onConfirm={confirmDelete}
        type="danger"
        confirmText="Sil"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  content: { padding: 24 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#FFF', marginBottom: 24, textAlign: 'center' },
  btnContainer: { marginTop: 20 },
  deleteContainer: { marginTop: 10, borderTopWidth: 1, borderTopColor: '#333', paddingTop: 20 }
});

export default EditCategoryScreen;