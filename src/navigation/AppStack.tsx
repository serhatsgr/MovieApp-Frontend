import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator, NativeStackNavigationOptions } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../hooks/useAuth';
import { 
  HomeStackParamList, 
  CategoryStackParamList, 
  ProfileStackParamList, 
  AdminStackParamList, 
  SearchStackParamList,
  AppTabParamList 
} from './types';

import MovieListScreen from '../screens/home/MovieListScreen';
import MovieDetailsScreen from '../screens/home/MovieDetailsScreen';
import SearchScreen from '../screens/home/SearchScreen';
import CommentsScreen from '../screens/comments/CommentsScreen';
import CategoriesScreen from '../screens/category/CategoriesScreen';
import CategoryMoviesScreen from '../screens/category/CategoryMoviesScreen';
import AddCategoryScreen from '../screens/category/AddCategoryScreen';
import EditCategoryScreen from '../screens/category/EditCategoryScreen';
import AddMovieScreen from '../screens/admin/AddMovieScreen';
import EditMovieScreen from '../screens/admin/EditMovieScreen';
import AdminHomeScreen from '../screens/admin/AdminHomeScreen';
import UserManagementScreen from '../screens/admin/UserManagementScreen';
import UserDetailsScreen from '../screens/admin/UserDetailsScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import EditProfileScreen from '../screens/profile/EditProfileScreen';
import FavoritesScreen from '../screens/profile/FavoritesScreen';
import WatchedScreen from '../screens/profile/WatchedScreen';
import AboutScreen from '../screens/profile/AboutScreen';

const THEME = {
  bg: '#000000',
  headerBg: '#000000',
  headerText: '#E50914',
  tabBarBg: '#121212',
  tabActive: '#E50914',
  tabInactive: '#B3B3B3'
};

const screenOptions: NativeStackNavigationOptions = {
  headerStyle: { backgroundColor: THEME.headerBg },
  headerTintColor: '#fff', 
  headerTitleStyle: { fontWeight: 'bold', color: '#fff' }, 
  contentStyle: { backgroundColor: THEME.bg }
};

const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const HomeStackNavigator = () => (
  <HomeStack.Navigator screenOptions={screenOptions}>
    <HomeStack.Screen 
      name="MovieList" 
      component={MovieListScreen} 
      options={{ 
        title: 'Movies & Series', 
        headerTitleStyle: { color: THEME.headerText, fontSize: 24, fontWeight: '900' } 
      }} 
    />
    <HomeStack.Screen name="AddMovie" component={AddMovieScreen} options={{ title: 'Yeni İçerik Ekle' }} />
    <HomeStack.Screen name="MovieDetails" component={MovieDetailsScreen} options={{ title: '', headerTransparent: true }} />
    <HomeStack.Screen name="EditMovie" component={EditMovieScreen} options={{ title: 'İçerik Düzenle' }} />
    <HomeStack.Screen name="Comments" component={CommentsScreen} options={{ title: 'Yorumlar' }} />
  </HomeStack.Navigator>
);

const SearchStack = createNativeStackNavigator<SearchStackParamList>();
const SearchStackNavigator = () => (
    <SearchStack.Navigator screenOptions={screenOptions}>
        <SearchStack.Screen name="Search" component={SearchScreen} options={{ headerShown: false }} />
        <SearchStack.Screen name="MovieDetails" component={MovieDetailsScreen} options={{ title: '', headerTransparent: true }} />
        <SearchStack.Screen name="Comments" component={CommentsScreen} options={{ title: 'Yorumlar' }} />
    </SearchStack.Navigator>
);

const CatStack = createNativeStackNavigator<CategoryStackParamList>();
const CategoryStackNavigator = () => (
  <CatStack.Navigator screenOptions={screenOptions}>
    <CatStack.Screen name="Categories" component={CategoriesScreen} options={{ title: 'Kategoriler' }} />
    <CatStack.Screen name="CategoryMovies" component={CategoryMoviesScreen} options={({ route }) => ({ title: route.params.categoryName })} />
    <CatStack.Screen name="AddCategory" component={AddCategoryScreen} options={{ title: 'Yeni Kategori', presentation: 'modal' }} />
    <CatStack.Screen name="EditCategory" component={EditCategoryScreen} options={{ title: 'Kategori Düzenle' }} />
    <CatStack.Screen name="AddMovie" component={AddMovieScreen} options={{ title: 'Yeni İçerik Ekle' }} />
    <CatStack.Screen name="MovieDetails" component={MovieDetailsScreen} options={{ title: '', headerTransparent: true }} />
    <CatStack.Screen name="EditMovie" component={EditMovieScreen} options={{ title: 'İçerik Düzenle' }} />
    <CatStack.Screen name="Comments" component={CommentsScreen} options={{ title: 'Yorumlar' }} />
  </CatStack.Navigator>
);

const AdminStack = createNativeStackNavigator<AdminStackParamList>();
const AdminStackNavigator = () => (
  <AdminStack.Navigator screenOptions={screenOptions}>
    <AdminStack.Screen name="AdminHome" component={AdminHomeScreen} options={{ title: 'Yönetim Paneli' }} />
    <AdminStack.Screen name="UserManagement" component={UserManagementScreen} options={{ title: 'Kullanıcılar' }} />
    <AdminStack.Screen name="UserDetails" component={UserDetailsScreen} options={{ title: 'Kullanıcı Detayı' }} />
    <AdminStack.Screen name="AddMovie" component={AddMovieScreen} options={{ title: 'Yeni Film Ekle' }} />
  </AdminStack.Navigator>
);

const ProfileStack = createNativeStackNavigator<ProfileStackParamList>();
const ProfileStackNavigator = () => (
  <ProfileStack.Navigator screenOptions={screenOptions}>
    <ProfileStack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profilim', headerShown: false }} />
    <ProfileStack.Screen name="EditProfile" component={EditProfileScreen} options={{ title: 'Profili Düzenle' }} />
    <ProfileStack.Screen name="Favorites" component={FavoritesScreen} options={{ title: 'Favorilerim' }} />
    <ProfileStack.Screen name="Watched" component={WatchedScreen} options={{ title: 'İzlediklerim' }} />
    <ProfileStack.Screen name="About" component={AboutScreen} options={{ title: 'Hakkında', headerShown: false }} />
    <ProfileStack.Screen name="MovieDetails" component={MovieDetailsScreen} options={{ title: '', headerTransparent: true }} />
  </ProfileStack.Navigator>
);

const Tab = createBottomTabNavigator<AppTabParamList>();

const AppStack = () => {
  const { isAdmin } = useAuth(); 
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: THEME.tabActive,
        tabBarInactiveTintColor: THEME.tabInactive,
        tabBarStyle: { 
          backgroundColor: THEME.tabBarBg, 
          borderTopColor: '#333',
          borderTopWidth: 1,
          height: 60 + insets.bottom, 
          paddingBottom: insets.bottom > 0 ? insets.bottom : 10,
          paddingTop: 10,
        },
        tabBarLabelStyle: { 
          fontSize: 10, 
          fontWeight: 'bold',
          marginBottom: 5
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'alert';

          if (route.name === 'HomeStack') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'SearchStack') iconName = focused ? 'search' : 'search-outline';
          else if (route.name === 'CategoryStack') iconName = focused ? 'grid' : 'grid-outline';
          else if (route.name === 'AdminTab') iconName = focused ? 'shield-checkmark' : 'shield-checkmark-outline';
          else if (route.name === 'ProfileStack') iconName = focused ? 'person' : 'person-outline';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeStack" component={HomeStackNavigator} options={{ title: 'Ana Sayfa' }} />
      <Tab.Screen name="SearchStack" component={SearchStackNavigator} options={{ title: 'Ara' }} /> 
      <Tab.Screen name="CategoryStack" component={CategoryStackNavigator} options={{ title: 'Kategoriler' }} />
      {isAdmin && <Tab.Screen name="AdminTab" component={AdminStackNavigator} options={{ title: 'Yönetim' }} />}
      <Tab.Screen name="ProfileStack" component={ProfileStackNavigator} options={{ title: 'Profil' }} />
    </Tab.Navigator>
  );
};

export default AppStack;