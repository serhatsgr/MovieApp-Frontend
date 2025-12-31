export interface CommentResponse {
  id: number;
  content: string;
  createdAt: string;
  updatedAt: string | null;
  userName: string;
  filmId: number;
  isAuthorBanned: boolean;
  isDeleted: boolean;
  parentCommentId: number | null;
  replies: CommentResponse[];
}

export interface CreateCommentRequest {
  content: string;
  filmId: number;
  parentCommentId?: number;
}

export interface UpdateCommentRequest {
  content: string;
}