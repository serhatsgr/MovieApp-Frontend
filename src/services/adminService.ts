import axiosInstance from '../api/axiosInstance';
import { ApiSuccess } from '../api/apiTypes';

export interface UserDto {
  id: number;
  username: string;
  email: string;
  isEnabled: boolean;
  roles: string[];
}

const getAllUsers = async (): Promise<ApiSuccess<UserDto[]>> => {
  const response = await axiosInstance.get<ApiSuccess<UserDto[]>>('/rest/api/admin/users');
  return response.data;
};

const getUserById = async (id: number): Promise<ApiSuccess<UserDto>> => {
  const response = await axiosInstance.get<ApiSuccess<UserDto>>(`/rest/api/admin/users/${id}`);
  return response.data;
};

const toggleBanUser = async (id: number): Promise<ApiSuccess<UserDto>> => {
  const response = await axiosInstance.put<ApiSuccess<UserDto>>(`/rest/api/admin/users/${id}/ban`, {});
  return response.data;
};

const toggleUserRole = async (id: number): Promise<ApiSuccess<UserDto>> => {
  const response = await axiosInstance.put<ApiSuccess<UserDto>>(`/rest/api/admin/users/${id}/role`, {});
  return response.data;
};

const deleteUser = async (id: number): Promise<ApiSuccess<string>> => {
  const response = await axiosInstance.delete<ApiSuccess<string>>(`/rest/api/admin/users/${id}`);
  return response.data;
};

export default { getAllUsers, getUserById, toggleBanUser, toggleUserRole, deleteUser };