import React, { useEffect, useState } from 'react';
import { 
  View, Text, StyleSheet, ScrollView, TextInput, 
  ActivityIndicator, Modal, FlatList, TouchableOpacity
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Ionicons } from '@expo/vector-icons';

import filmService from '../../services/filmService';
import categoryService from '../../services/categoryService';
import { DtoCategory } from '../../models/category';
import { ListingType } from '../../models/film';
import CustomButton from '../../components/CustomButton';
import { showSuccess, showError } from '../../services/notificationService';

const movieSchema = yup.object().shape({
  title: yup.string().required('İçerik adı zorunludur').min(2, 'En az 2 karakter'),
  description: yup.string().required('Açıklama zorunludur').min(10, 'En az 10 karakter'),
  releaseDate: yup.string().required('Tarih zorunludur (YYYY-MM-DD)'),
  posterUrl: yup.string().required('Poster URL zorunludur').url('Geçerli URL giriniz'),
  trailerUrl: yup.string().required('Fragman URL zorunludur').url('Geçerli URL giriniz'),
  categoryIds: yup.array().of(yup.number()).min(1, 'En az bir kategori seçiniz')
});

type FormData = {
  title: string; description: string; releaseDate: string;
  posterUrl: string; trailerUrl: string; categoryIds: number[];
};

const AddMovieScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { categoryId: preSelectedId } = route.params || {};

  const [categories, setCategories] = useState<DtoCategory[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [listingType, setListingType] = useState<ListingType>('VISION');

  const { control, handleSubmit, setValue, getValues, watch, formState: { errors } } = useForm<FormData>({
    resolver: yupResolver(movieSchema) as any,
    defaultValues: {
      title: '', 
      description: '', 
      releaseDate: '', 
      posterUrl: '', 
      trailerUrl: '', 
      categoryIds: preSelectedId ? [preSelectedId] : [] 
    }
  });

  const watchedCategoryIds = watch('categoryIds');

  const getSelectedCategoryNames = () => {
      if (!watchedCategoryIds || watchedCategoryIds.length === 0) return '';
      return categories
          .filter(c => watchedCategoryIds.includes(c.id))
          .map(c => c.name)
          .join(', ');
  };

  useEffect(() => {
    categoryService.getAllCategories()
      .then(res => setCategories(res.data))
      .catch(() => {});
  }, []);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      await filmService.addFilm({
        ...data,
        categoryIds: data.categoryIds, 
        listingType: listingType
      });
      showSuccess("İçerik başarıyla eklendi!");
      navigation.goBack();
    } catch (error: any) {
      console.log("İçerik ekleme hatası:", error.message);
    } finally { setIsSubmitting(false); }
  };

  const toggleCategory = (id: number) => {
      const current = getValues('categoryIds') || [];
      if (current.includes(id)) {
          setValue('categoryIds', current.filter(c => c !== id));
      } else {
          setValue('categoryIds', [...current, id]);
      }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <Text style={styles.label}>İçerik Tipi</Text>
        <View style={styles.typeRow}>
            {['VISION', 'ARCHIVE', 'SERIES'].map((type) => (
                <TouchableOpacity 
                    key={type}
                    style={[styles.typeBtn, listingType === type && styles.activeTypeBtn]}
                    onPress={() => setListingType(type as ListingType)}
                >
                    <Text style={[styles.typeText, listingType === type && styles.activeTypeText]}>
                        {type === 'VISION' ? 'Vizyon' : type === 'ARCHIVE' ? 'Arşiv' : 'Dizi'}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>

        <FormInput control={control} name="title" label="Başlık" placeholder="İçerik adı..." error={errors.title} />
        <FormInput control={control} name="description" label="Açıklama" placeholder="Özet..." multiline error={errors.description} />
        <FormInput control={control} name="releaseDate" label="Yayın Tarihi" placeholder="YYYY-MM-DD" error={errors.releaseDate} />
        <FormInput control={control} name="posterUrl" label="Poster URL" placeholder="https://..." error={errors.posterUrl} />
        <FormInput control={control} name="trailerUrl" label="Fragman URL" placeholder="https://..." error={errors.trailerUrl} />

        <View style={{ marginBottom: 15 }}>
            <Text style={styles.label}>Kategoriler</Text>
            <TouchableOpacity 
                style={[styles.input, styles.dropdown]} 
                onPress={() => setModalVisible(true)}
                activeOpacity={0.7}
            >
                <Text style={{color: watchedCategoryIds?.length > 0 ? '#FFF' : '#666', flex: 1}}>
                    {getSelectedCategoryNames() || "Kategori Seçiniz"}
                </Text>
                <Ionicons name="chevron-down" size={20} color="#666" />
            </TouchableOpacity>
            {errors.categoryIds && <Text style={styles.errorText}>{errors.categoryIds.message}</Text>}
        </View>

        <View style={{ marginTop: 20 }}>
            <CustomButton title="Kaydet" onPress={handleSubmit(onSubmit)} loading={isSubmitting} />
        </View>

        <Modal visible={modalVisible} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Kategori Seç</Text>
                        <TouchableOpacity onPress={() => setModalVisible(false)}>
                            <Ionicons name="close" size={24} color="#FFF" />
                        </TouchableOpacity>
                    </View>

                    <FlatList
                        data={categories}
                        keyExtractor={item => item.id.toString()}
                        style={{ maxHeight: 400 }}
                        renderItem={({item}) => {
                            const isSelected = watchedCategoryIds?.includes(item.id);
                            return (
                                <TouchableOpacity 
                                    style={[styles.modalItem, isSelected && styles.modalItemActive]} 
                                    onPress={() => toggleCategory(item.id)}
                                >
                                    <Text style={[styles.modalItemText, isSelected && styles.modalItemTextActive]}>
                                        {item.name}
                                    </Text>
                                    {isSelected && <Ionicons name="checkmark-circle" size={24} color="#000" />}
                                </TouchableOpacity>
                            );
                        }}
                    />
                    <View style={{ marginTop: 10 }}>
                        <CustomButton title="Tamam" onPress={() => setModalVisible(false)} />
                    </View>
                </View>
            </View>
        </Modal>

      </ScrollView>
    </SafeAreaView>
  );
};

const FormInput = ({ control, name, label, placeholder, error, multiline }: any) => (
  <View style={{ marginBottom: 15 }}>
    <Text style={styles.label}>{label}</Text>
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value } }) => (
        <TextInput
          style={[styles.input, multiline && { height: 100, textAlignVertical: 'top' }]}
          onBlur={onBlur}
          onChangeText={onChange}
          value={value ? value.toString() : ''}
          placeholder={placeholder}
          placeholderTextColor="#666"
          multiline={multiline}
        />
      )}
    />
    {error && <Text style={styles.errorText}>{error.message}</Text>}
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  scrollContent: { padding: 20 },
  label: { color: '#B3B3B3', marginBottom: 8, fontSize: 14, fontWeight: '600' },
  input: {
    backgroundColor: '#333', borderRadius: 8, padding: 14, color: '#FFF', fontSize: 16
  },
  dropdown: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  errorText: { color: '#E50914', fontSize: 12, marginTop: 4 },
  
  typeRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  typeBtn: { flex: 1, padding: 12, borderRadius: 6, borderWidth: 1, borderColor: '#333', alignItems: 'center' },
  activeTypeBtn: { backgroundColor: '#E50914', borderColor: '#E50914' },
  typeText: { color: '#B3B3B3', fontWeight: 'bold' },
  activeTypeText: { color: '#FFF' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', padding: 20 },
  modalContent: { backgroundColor: '#1E1E1E', borderRadius: 12, padding: 20, maxHeight: '80%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  modalTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  modalItem: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#333', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modalItemActive: { backgroundColor: '#E50914', borderRadius: 8, borderBottomWidth: 0 },
  modalItemText: { color: '#FFF', fontSize: 16 },
  modalItemTextActive: { color: '#000', fontWeight: 'bold' }
});

export default AddMovieScreen;