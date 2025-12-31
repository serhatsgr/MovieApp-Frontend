import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import * as SecureStore from 'expo-secure-store';
import { logoutUser } from '../store/slices/authSlice';
import { getFriendlyErrorMessage } from '../utils/errorMapper';
import { showError } from '../services/notificationService';
import { ApiErrorResponse } from './apiTypes';

let store: any = null;

export const injectStore = (_store: any) => {
  store = _store;
};

const BASE_URL = 'http://192.168.1.117:8080'; 

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = await SecureStore.getItemAsync('user_jwt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    
    if (!error.response) {
      const netMsg = getFriendlyErrorMessage('NETWORK_ERROR');
      showError(netMsg);
      return Promise.reject(new Error(netMsg));
    }

    const { status, data } = error.response;
    const backendError = data as ApiErrorResponse;

    let displayMessage = '';

    if (backendError?.message) {
      displayMessage = backendError.message;
    } 
    else if (backendError?.code) {
      displayMessage = getFriendlyErrorMessage(backendError.code);
    }
    else {
      displayMessage = getFriendlyErrorMessage(String(status));
    }

    if (status === 401) {
        if (store) {
            await store.dispatch(logoutUser());
        }
        if (!backendError?.message) {
            displayMessage = "Oturum süreniz doldu. Lütfen tekrar giriş yapın.";
        }
    }

    if (status === 400 && backendError?.details && typeof backendError.details === 'object') {
    }

    const isGetRequest = error.config?.method === 'get';
    if (!(isGetRequest && status === 404)) {
        showError(displayMessage);
    }

    return Promise.reject(new Error(displayMessage));
  }
);

export default axiosInstance;