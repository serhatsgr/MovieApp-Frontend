import axiosInstance from '../api/axiosInstance';
import { ApiSuccess } from '../api/apiTypes';
import { CommentResponse, CreateCommentRequest } from '../models/comment';

const getCommentsByFilm = async (filmId: number): Promise<ApiSuccess<CommentResponse[]>> => {
  const response = await axiosInstance.get<ApiSuccess<CommentResponse[]>>(`/rest/api/comments/film/${filmId}`);
  return response.data;
};

const addComment = async (data: CreateCommentRequest): Promise<ApiSuccess<CommentResponse>> => {
  const response = await axiosInstance.post<ApiSuccess<CommentResponse>>('/rest/api/comments/save', data);
  return response.data;
};

const updateComment = async (id: number, content: string): Promise<ApiSuccess<CommentResponse>> => {
  const response = await axiosInstance.put<ApiSuccess<CommentResponse>>(`/rest/api/comments/update/${id}`, { content });
  return response.data;
};

const deleteComment = async (id: number): Promise<ApiSuccess<void>> => {
  const response = await axiosInstance.delete<ApiSuccess<void>>(`/rest/api/comments/delete/${id}`);
  return response.data;
};

export default { getCommentsByFilm, addComment, updateComment, deleteComment };