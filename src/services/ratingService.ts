import axiosInstance from '../api/axiosInstance';
import { ApiSuccess } from '../api/apiTypes';

export interface RatingRequest {
  score: number;
}

export interface UserRatingResponse {
  score: number;
}

const submitRating = async (filmId: number, score: number): Promise<ApiSuccess<string>> => {
  const response = await axiosInstance.post<ApiSuccess<string>>(`/rest/api/movies/${filmId}/ratings`, { score });
  return response.data;
};

const getMyRating = async (filmId: number): Promise<ApiSuccess<UserRatingResponse>> => {
  const response = await axiosInstance.get<ApiSuccess<UserRatingResponse>>(`/rest/api/movies/${filmId}/ratings/me`);
  return response.data;
};

const deleteRating = async (filmId: number): Promise<ApiSuccess<string>> => {
  const response = await axiosInstance.delete<ApiSuccess<string>>(`/rest/api/movies/${filmId}/ratings`);
  return response.data;
};

export default { submitRating, getMyRating, deleteRating };