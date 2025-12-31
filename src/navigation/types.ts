export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  VerifyCode: undefined;
  PasswordReset: undefined;
};

export type CommonStackParamList = {
  MovieDetails: { filmId: number };
  Comments: { filmId: number };
  EditMovie: { filmId: number };
  AddMovie: { categoryId?: number; categoryName?: string } | undefined;
};

export type HomeStackParamList = CommonStackParamList & {
  MovieList: undefined;
};

export type CategoryStackParamList = CommonStackParamList & {
  Categories: undefined;
  CategoryMovies: { categoryId: number; categoryName: string };
  AddCategory: undefined;
  EditCategory: { categoryId: number; currentName: string; currentDesc: string };
};

export type AdminStackParamList = CommonStackParamList & {
  AdminHome: undefined;
  UserManagement: undefined;
  UserDetails: { userId: number };
};

export type ProfileStackParamList = {
  Profile: undefined;
  EditProfile: undefined;
  Favorites: undefined;
  Watched: undefined;
  About: undefined;
  MovieDetails: { filmId: number };
};

export type SearchStackParamList = CommonStackParamList & {
  Search: undefined;
};

export type AppTabParamList = {
  HomeStack: undefined;
  SearchStack: undefined;
  CategoryStack: undefined;
  AdminTab: undefined;
  ProfileStack: undefined;
};