import axiosInstance from '../api/axiosInstance';
import { ApiSuccess } from '../api/apiTypes';
import { AuthRequest, AuthResponse, CreateUserRequest, CreateUserResponse } from '../models/auth';

const login = async (data: AuthRequest): Promise<ApiSuccess<AuthResponse>> => {
  const response = await axiosInstance.post<ApiSuccess<AuthResponse>>('/auth/login', data);
  return response.data;
};

const register = async (data: CreateUserRequest): Promise<ApiSuccess<CreateUserResponse>> => {
  const response = await axiosInstance.post<ApiSuccess<CreateUserResponse>>('/auth/register', data);
  return response.data;
};

const refreshToken = async (token: string): Promise<ApiSuccess<AuthResponse>> => {
  const response = await axiosInstance.post<ApiSuccess<AuthResponse>>('/auth/refresh-token', { token });
  return response.data;
};

const googleLogin = async (idToken: string): Promise<ApiSuccess<AuthResponse>> => {
  const response = await axiosInstance.post<ApiSuccess<AuthResponse>>('/auth/google', { idToken });
  return response.data;
};

const forgotPassword = async (email: string): Promise<ApiSuccess<string>> => {
  const response = await axiosInstance.post('/auth/forgot-password', { email });
  return response.data;
};

const verifyOtp = async (email: string, otp: string): Promise<ApiSuccess<string>> => {
  const response = await axiosInstance.post('/auth/verify-reset-code', { email, otp });
  return response.data;
};

const resetPassword = async (resetToken: string, newPassword: string, confirmNewPassword: string): Promise<ApiSuccess<string>> => {
  const response = await axiosInstance.post('/auth/reset-password', { 
    resetToken, newPassword, confirmNewPassword 
  });
  return response.data;
};

export default { login, register, refreshToken, forgotPassword, verifyOtp, resetPassword, googleLogin };