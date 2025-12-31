import axiosInstance from '../api/axiosInstance';
import { ApiSuccess } from '../api/apiTypes';
import { DtoFilm } from '../models/film';

const getWatched = async (): Promise<ApiSuccess<DtoFilm[]>> => {
  const response = await axiosInstance.get('/rest/api/interactions/watched');
  return response.data;
};

const markWatched = async (filmId: number): Promise<ApiSuccess<string>> => {
  const response = await axiosInstance.post(`/rest/api/interactions/watched/${filmId}`);
  return response.data;
};

const unmarkWatched = async (filmId: number): Promise<ApiSuccess<string>> => {
  const response = await axiosInstance.delete(`/rest/api/interactions/watched/${filmId}`);
  return response.data;
};

export default { getWatched, markWatched, unmarkWatched };