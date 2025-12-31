import React, { useEffect, useState } from 'react';
import { 
  View, Text, StyleSheet, ScrollView, TextInput, 
  ActivityIndicator, Image, Modal, TouchableOpacity, FlatList
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Ionicons } from '@expo/vector-icons';

import filmService from '../../services/filmService';
import categoryService from '../../services/categoryService';
import CustomButton from '../../components/CustomButton';
import CustomAlert from '../../components/CustomAlert'; // EKLENDİ
import { DtoFilmIU, ListingType } from '../../models/film';
import { DtoCategory } from '../../models/category';
import { showSuccess } from '../../services/notificationService';

const movieSchema = yup.object().shape({
  title: yup.string().required('Zorunlu'),
  description: yup.string().required('Zorunlu'),
  releaseDate: yup.string().required('Zorunlu'),
  posterUrl: yup.string().required('Zorunlu').url('URL geçersiz'),
  trailerUrl: yup.string().required('Zorunlu').url('URL geçersiz'),
  categoryIds: yup.array().of(yup.number()).min(1, 'En az bir kategori seçiniz')
});

type FormData = {
  title: string; description: string; releaseDate: string;
  posterUrl: string; trailerUrl: string; categoryIds: number[];
};

const EditMovieScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const filmId = route.params?.filmId;

  const [isLoadingData, setIsLoadingData] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [categories, setCategories] = useState<DtoCategory[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [listingType, setListingType] = useState<ListingType>('VISION');

  const [alertVisible, setAlertVisible] = useState(false);

  const { control, handleSubmit, reset, watch, setValue, getValues, formState: { errors } } = useForm<FormData>({
    resolver: yupResolver(movieSchema) as any,
    defaultValues: { 
        title: '', description: '', releaseDate: '', posterUrl: '', trailerUrl: '', categoryIds: [] 
    }
  });

  const watchedPoster = watch('posterUrl');
  const watchedCategoryIds = watch('categoryIds');

  const getSelectedCategoryNames = () => {
      if (!watchedCategoryIds || watchedCategoryIds.length === 0) return '';
      return categories
          .filter(c => watchedCategoryIds.includes(c.id))
          .map(c => c.name)
          .join(', ');
  };

  useEffect(() => {
    if (!filmId) {
        navigation.goBack();
        return;
    }

    const loadData = async () => {
      try {
        const [filmRes, catRes] = await Promise.all([
          filmService.getFilmById(filmId),
          categoryService.getAllCategories()
        ]);
        const film = filmRes.data;
        const allCats = catRes.data;
        setCategories(allCats);
        
        if (film.listingType) {
            setListingType(film.listingType);
        }
        
        const matchedIds = film.categorys
          .map((cName: string) => allCats.find(c => c.name === cName)?.id)
          .filter((id: number | undefined): id is number => id !== undefined);

        reset({
          title: film.title,
          description: film.description,
          releaseDate: film.releaseDate.toString(),
          posterUrl: film.posterUrl,
          trailerUrl: film.trailerUrl,
          categoryIds: matchedIds
        });
      } catch (e) { 
        navigation.goBack(); 
      }
      finally { setIsLoadingData(false); }
    };
    loadData();
  }, [filmId]);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const payload: DtoFilmIU = {
        title: data.title,
        description: data.description,
        releaseDate: data.releaseDate,
        posterUrl: data.posterUrl,
        trailerUrl: data.trailerUrl,
        categoryIds: data.categoryIds,
        listingType: listingType 
      };
      await filmService.updateFilm(filmId, payload);
      showSuccess("Film başarıyla güncellendi.");
      navigation.goBack(); 
    } catch (e: any) { 
      console.log("Update error:", e.message);
    }
    finally { setIsSubmitting(false); }
  };

  const handleDeletePress = () => {
    setAlertVisible(true);
  };

  const confirmDelete = async () => {
    setAlertVisible(false);
    setIsSubmitting(true);
      try {
        await filmService.deleteFilm(filmId);
        showSuccess("Film silindi.");
        navigation.pop(2);
    } catch (error: any) {
        console.log("Delete error:", error.message);
    } finally {
        setIsSubmitting(false);
    }
  };

  const toggleCategory = (id: number) => {
      const current = getValues('categoryIds') || [];
      if (current.includes(id)) {
          setValue('categoryIds', current.filter(c => c !== id));
      } else {
          setValue('categoryIds', [...current, id]);
      }
  };

  if (!filmId || isLoadingData) return <View style={styles.center}><ActivityIndicator size="large" color="#E50914"/></View>;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.previewContainer}>
            <Image source={{ uri: watchedPoster || 'https://via.placeholder.com/150' }} style={styles.previewImage} />
        </View>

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

        <FormInput control={control} name="title" label="Başlık" error={errors.title} />
        <FormInput control={control} name="description" label="Açıklama" multiline error={errors.description} />
        <FormInput control={control} name="releaseDate" label="Tarih (YYYY-AA-GG)" error={errors.releaseDate} />
        <FormInput control={control} name="posterUrl" label="Poster URL" error={errors.posterUrl} />
        <FormInput control={control} name="trailerUrl" label="Fragman URL" error={errors.trailerUrl} />
        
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

        <View style={styles.btnContainer}>
            <CustomButton title="Kaydet" onPress={handleSubmit(onSubmit)} loading={isSubmitting} />
            <CustomButton title="İptal" onPress={() => navigation.goBack()} variant="outline" />
            
            <View style={styles.deleteContainer}>
                <CustomButton 
                    title="Filmi Sil" 
                    onPress={handleDeletePress} 
                    loading={isSubmitting} 
                    variant="danger" 
                />
            </View>
        </View>

        <Modal visible={modalVisible} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Kategorileri Seç</Text>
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

      <CustomAlert 
        visible={alertVisible}
        title="Filmi Sil"
        message="Bu filmi kalıcı olarak silmek istediğinize emin misiniz?"
        onCancel={() => setAlertVisible(false)}
        onConfirm={confirmDelete}
        type="danger"
        confirmText="Sil"
      />
    </SafeAreaView>
  );
};

const FormInput = ({ control, name, label, error, multiline }: any) => (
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
          value={value}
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
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' },
  scrollContent: { padding: 20 },
  previewContainer: { alignItems: 'center', marginBottom: 20 },
  previewImage: { width: 100, height: 150, borderRadius: 8, backgroundColor: '#333' },
  label: { color: '#B3B3B3', marginBottom: 6, fontSize: 14, fontWeight: '600' },
  input: { backgroundColor: '#333', borderRadius: 8, padding: 12, color: '#FFF', fontSize: 16 },
  errorText: { color: '#E50914', fontSize: 12, marginTop: 4 },
  btnContainer: { marginTop: 20 },
  deleteContainer: { marginTop: 20, borderTopWidth: 1, borderTopColor: '#333', paddingTop: 20 },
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
  modalItemTextActive: { color: '#000', fontWeight: 'bold' },
  dropdown: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});

export default EditMovieScreen;