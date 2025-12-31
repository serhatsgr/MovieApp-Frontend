import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import authService from '../../services/authService';
import userService, { UpdateUserRequest } from '../../services/userService';
import * as SecureStore from 'expo-secure-store';
import { AuthRequest, CreateUserRequest } from '../../models/auth';

interface AuthState {
  token: string | null;
  refreshToken: string | null;
  username: string | null;
  role: string | null;
  
  resetEmail: string | null;
  resetToken: string | null;
  
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  token: null,
  refreshToken: null,
  username: null,
  role: null,
  resetEmail: null,
  resetToken: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials: AuthRequest, { rejectWithValue }) => {
    try {
      const response = await authService.login(credentials);
      const { accessToken, refreshToken, username, role } = response.data; 

      await SecureStore.setItemAsync('user_jwt_token', accessToken);
      if (refreshToken) await SecureStore.setItemAsync('user_refresh_token', refreshToken);
      await SecureStore.setItemAsync('user_username', username);
      await SecureStore.setItemAsync('user_role', role);

      return { accessToken, refreshToken, username, role };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Giriş başarısız');
    }
  }
);

export const loginWithGoogle = createAsyncThunk(
  'auth/loginWithGoogle',
  async (idToken: string, { rejectWithValue }) => {
    try {
      const response = await authService.googleLogin(idToken);
      const { accessToken, refreshToken, username, role } = response.data;

      await SecureStore.setItemAsync('user_jwt_token', accessToken);
      if (refreshToken) await SecureStore.setItemAsync('user_refresh_token', refreshToken);
      await SecureStore.setItemAsync('user_username', username);
      await SecureStore.setItemAsync('user_role', role);

      return { accessToken, refreshToken, username, role };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Google girişi başarısız');
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async (data: CreateUserRequest, { rejectWithValue }) => {
    try {
      const response = await authService.register(data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Kayıt başarısız');
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await SecureStore.deleteItemAsync('user_jwt_token');
      await SecureStore.deleteItemAsync('user_refresh_token');
      await SecureStore.deleteItemAsync('user_username');
      await SecureStore.deleteItemAsync('user_role');
      return true;
    } catch (error: any) {
      return rejectWithValue('Çıkış hatası');
    }
  }
);

export const loadUserFromStorage = createAsyncThunk(
  'auth/loadUserFromStorage',
  async (_, { rejectWithValue }) => {
    try {
      const token = await SecureStore.getItemAsync('user_jwt_token');
      const refreshToken = await SecureStore.getItemAsync('user_refresh_token');
      const username = await SecureStore.getItemAsync('user_username');
      const role = await SecureStore.getItemAsync('user_role');

      if (token && username && role) {
        return { token, refreshToken, username, role };
      }
      return rejectWithValue('Oturum yok');
    } catch (error) {
      return rejectWithValue('Depolama hatası');
    }
  }
);

export const updateUserInfo = createAsyncThunk(
  'auth/updateUserInfo',
  async (data: UpdateUserRequest, { rejectWithValue }) => {
    try {
      const response = await userService.updateUser(data);
      const { accessToken, refreshToken, username } = response.data; 

      if (accessToken) await SecureStore.setItemAsync('user_jwt_token', accessToken);
      if (refreshToken) await SecureStore.setItemAsync('user_refresh_token', refreshToken);
      await SecureStore.setItemAsync('user_username', username);

      return { accessToken, refreshToken, username };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Güncelleme başarısız');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => { state.error = null; },
    setResetEmail: (state, action: PayloadAction<string>) => { state.resetEmail = action.payload; },
    setResetToken: (state, action: PayloadAction<string>) => { state.resetToken = action.payload; },
    clearResetState: (state) => { state.resetEmail = null; state.resetToken = null; }
  },
  extraReducers: (builder) => {
    builder.addCase(loginUser.pending, (state) => { state.loading = true; state.error = null; });
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.token = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.username = action.payload.username;
      state.role = action.payload.role;
    });
    builder.addCase(loginUser.rejected, (state, action) => { 
      state.loading = false; 
      state.isAuthenticated = false; 
      state.error = action.payload as string; 
    });

    builder.addCase(loginWithGoogle.pending, (state) => { state.loading = true; state.error = null; });
    builder.addCase(loginWithGoogle.fulfilled, (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.token = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.username = action.payload.username;
      state.role = action.payload.role;
    });
    builder.addCase(loginWithGoogle.rejected, (state, action) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.error = action.payload as string;
    });

    builder.addCase(registerUser.pending, (state) => { state.loading = true; state.error = null; });
    builder.addCase(registerUser.fulfilled, (state) => { state.loading = false; state.error = null; });
    builder.addCase(registerUser.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; });

    builder.addCase(logoutUser.fulfilled, (state) => {
      Object.assign(state, initialState);
    });

    builder.addCase(loadUserFromStorage.fulfilled, (state, action) => {
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken;
      state.username = action.payload.username;
      state.role = action.payload.role;
      state.isAuthenticated = true;
    });
    builder.addCase(loadUserFromStorage.rejected, (state) => {
      state.token = null;
      state.isAuthenticated = false;
    });

    builder.addCase(updateUserInfo.pending, (state) => { state.loading = true; state.error = null; });
    builder.addCase(updateUserInfo.fulfilled, (state, action) => {
      state.loading = false;
      state.token = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.username = action.payload.username;
    });
    builder.addCase(updateUserInfo.rejected, (state, action) => { 
      state.loading = false; 
      state.error = action.payload as string; 
    });
  },
});

export const { clearError, setResetEmail, setResetToken, clearResetState } = authSlice.actions;
export default authSlice.reducer;