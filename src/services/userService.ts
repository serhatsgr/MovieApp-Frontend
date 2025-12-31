import axiosInstance from '../api/axiosInstance';
import { ApiSuccess } from '../api/apiTypes';
import { AuthResponse } from '../models/auth';

export interface UpdateUserRequest {
  username: string;
  email: string;
}

const deleteAccount = async (): Promise<ApiSuccess<string>> => {
  const response = await axiosInstance.delete<ApiSuccess<string>>('/rest/api/user/delete');
  return response.data;
};

const updateUser = async (data: UpdateUserRequest): Promise<ApiSuccess<AuthResponse>> => {
  const response = await axiosInstance.put<ApiSuccess<AuthResponse>>('/rest/api/user/update', data);
  return response.data;
};


export default { updateUser, deleteAccount };

