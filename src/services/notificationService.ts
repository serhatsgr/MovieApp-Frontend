import Toast from 'react-native-toast-message';

export const showSuccess = (message: string, title?: string) => {
  Toast.show({
    type: "success",
    text1: title || "Başarılı",
    text2: message,
    position: "top",
    visibilityTime: 2500,
  });
};

export const showError = (message: string, title?: string) => {
  Toast.show({
    type: "error",
    text1: title || "Hata",
    text2: message,
    position: "top",
    visibilityTime: 3000,
  });
};

export const showInfo = (message: string) => {
  Toast.show({
    type: 'info',
    text1: 'Bilgi',
    text2: message,
  });
};