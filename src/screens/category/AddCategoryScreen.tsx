import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, SafeAreaView, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import categoryService from '../../services/categoryService';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { showError, showSuccess } from '../../services/notificationService';

const AddCategoryScreen = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

const handleSubmit = async () => {
  if (!name.trim()) {
    showError("Kategori adı boş olamaz.", "Hata");
    return;
  }

  setLoading(true);

  try {
    await categoryService.createCategory({ name, description });

    showSuccess("Kategori oluşturuldu.", "Başarılı");

    setTimeout(() => {
      navigation.goBack();
    }, 800);

  } catch (error: any) {
    console.log("Kategori ekleme hatası:", error.message);
  } finally {
    setLoading(false);
  }
};


  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.headerTitle}>Yeni Kategori</Text>
        
        <CustomInput label="Kategori Adı" value={name} onChangeText={setName} placeholder="Örn: Bilim Kurgu" />
        <CustomInput label="Açıklama" value={description} onChangeText={setDescription} placeholder="Kategori açıklaması..." multiline numberOfLines={3} />

        <View style={styles.btnContainer}>
            <CustomButton title="Kaydet" onPress={handleSubmit} loading={loading} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  content: { padding: 24 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#FFF', marginBottom: 24, textAlign: 'center' },
  btnContainer: { marginTop: 20 }
});

export default AddCategoryScreen;