import axiosInstance from '../api/axiosInstance';
import { ApiSuccess } from '../api/apiTypes';
import { DtoCategory, DtoCategoryIU } from '../models/category';

const getAllCategories = async (): Promise<ApiSuccess<DtoCategory[]>> => {
  const response = await axiosInstance.get<ApiSuccess<DtoCategory[]>>('/rest/api/category/list');
  return response.data;
};

const getCategoryById = async (id: number): Promise<ApiSuccess<DtoCategory>> => {
  const response = await axiosInstance.get<ApiSuccess<DtoCategory>>(`/rest/api/category/list/${id}`);
  return response.data;
};

const createCategory = async (data: DtoCategoryIU): Promise<ApiSuccess<DtoCategory>> => {
  const response = await axiosInstance.post<ApiSuccess<DtoCategory>>('/rest/api/category/create', data);
  return response.data;
};

const updateCategory = async (id: number, data: DtoCategoryIU): Promise<ApiSuccess<DtoCategory>> => {
  const response = await axiosInstance.put<ApiSuccess<DtoCategory>>(`/rest/api/category/update/${id}`, data);
  return response.data;
};

const deleteCategory = async (id: number): Promise<ApiSuccess<string>> => {
  const response = await axiosInstance.delete<ApiSuccess<string>>(`/rest/api/category/delete/${id}`);
  return response.data;
};

export default { getAllCategories, getCategoryById, createCategory, updateCategory, deleteCategory };