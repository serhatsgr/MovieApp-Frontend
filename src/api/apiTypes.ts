export interface ApiSuccess<T> {
  status: number;
  message: string;
  data: T;
  traceId: string;
  timestamp: string;
}

export interface ApiErrorResponse {
  status: number;
  error: string; // HTTP Status Text (Bad Request vb.)
  code: string;  // Özel hata kodu (1001, 3001 vb.)
  message: string; // Kullanıcıya gösterilecek ANA mesaj
  timestamp: string;
  path: string;
  traceId: string;
  details?: Record<string, string[]> | string | null; // Validation listesi veya string detay
}