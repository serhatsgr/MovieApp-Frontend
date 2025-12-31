export const getFriendlyErrorMessage = (errorCode: string): string => {
  const errorMap: Record<string, string> = {
    'NETWORK_ERROR': 'Sunucuya ulaşılamıyor. İnternet bağlantınızı kontrol edin.',
    '400': 'İstek hatalı veya eksik bilgi içeriyor.',
    '401': 'Lütfen giriş yapınız.',
    '403': 'Bu işlem için yetkiniz yok.',
    '404': 'İstenilen veri bulunamadı.',
    '500': 'Sunucu tarafında bir sorun oluştu.',
    '503': 'Servis şu an kullanılamıyor.',
    
    '1000': 'Geçersiz işlem.',
    '3001': 'Bu kayıt zaten mevcut.', // Duplicate
    '9999': 'Beklenmeyen bir hata oluştu.'
  };

  return errorMap[errorCode] || 'Bir hata oluştu.';
};