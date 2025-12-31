import axiosInstance from '../api/axiosInstance';
import { ApiSuccess } from '../api/apiTypes';
import { DtoFilm } from '../models/film';

const getFavorites = async (): Promise<ApiSuccess<DtoFilm[]>> => {
  const response = await axiosInstance.get('/rest/api/interactions/favorites');
  return response.data;
};

const addFavorite = async (filmId: number): Promise<ApiSuccess<string>> => {
  const response = await axiosInstance.post(`/rest/api/interactions/favorites/${filmId}`);
  return response.data;
};

const removeFavorite = async (filmId: number): Promise<ApiSuccess<string>> => {
  const response = await axiosInstance.delete(`/rest/api/interactions/favorites/${filmId}`);
  return response.data;
};

export default { getFavorites, addFavorite, removeFavorite };