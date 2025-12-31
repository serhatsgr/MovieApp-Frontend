export interface AuthRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  username: string;
  role: string;
  message: string;
  success: boolean;
}

export interface CreateUserRequest {
  username: string;
  email: string;
  password: string;
  authorities: string[]; // Örn: ["ROLE_USER"]
}

export interface CreateUserResponse {
  username: string;
  email: string;
  role: string;
  message: string;
  success: boolean;
}

export interface RefreshTokenRequest {
  token: string;
}