import axiosInstance from '../api/axiosInstance';
import { ApiSuccess } from '../api/apiTypes';
import { DtoFilm, DtoFilmIU, ListingType } from '../models/film';

const getAllFilms = async (type?: ListingType): Promise<ApiSuccess<DtoFilm[]>> => {
  const url = type ? `/rest/api/film/list?type=${type}` : '/rest/api/film/list';
  const response = await axiosInstance.get<ApiSuccess<DtoFilm[]>>(url);
  return response.data;
};

const getFilmById = async (id: number): Promise<ApiSuccess<DtoFilm>> => {
  const response = await axiosInstance.get<ApiSuccess<DtoFilm>>(`/rest/api/film/list/${id}`);
  return response.data;
};

const addFilm = async (data: DtoFilmIU): Promise<ApiSuccess<DtoFilm>> => {
  const response = await axiosInstance.post<ApiSuccess<DtoFilm>>('/rest/api/film/save', data);
  return response.data;
};

const updateFilm = async (id: number, data: DtoFilmIU): Promise<ApiSuccess<DtoFilm>> => {
  const response = await axiosInstance.put<ApiSuccess<DtoFilm>>(`/rest/api/film/update/${id}`, data);
  return response.data;
};

const deleteFilm = async (id: number): Promise<ApiSuccess<string>> => {
  const response = await axiosInstance.delete<ApiSuccess<string>>(`/rest/api/film/delete/${id}`);
  return response.data;
};

const searchFilms = async (query: string): Promise<ApiSuccess<DtoFilm[]>> => {
  const response = await axiosInstance.get<ApiSuccess<DtoFilm[]>>(`/rest/api/film/search?query=${encodeURIComponent(query)}`);
  return response.data;
};

export default { getAllFilms, getFilmById, addFilm, updateFilm, deleteFilm, searchFilms };