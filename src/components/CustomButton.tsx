import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';

interface Props {
  title: string;
  onPress: () => void;
  loading?: boolean;
  variant?: 'primary' | 'danger' | 'outline';
}

const CustomButton: React.FC<Props> = ({ title, onPress, loading, variant = 'primary' }) => {
  const getButtonStyle = () => {
    switch(variant) {
      case 'danger': return styles.dangerButton;
      case 'outline': return styles.outlineButton;
      default: return styles.primaryButton;
    }
  };

  const getTextStyle = () => {
    if (variant === 'outline') return styles.outlineText;
    return styles.text;
  };

  return (
    <TouchableOpacity 
      style={[styles.baseButton, getButtonStyle()]} 
      onPress={onPress} 
      disabled={loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text style={getTextStyle()}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  baseButton: { padding: 16, borderRadius: 6, alignItems: 'center', marginVertical: 6 },
  primaryButton: { backgroundColor: '#E50914' },
  dangerButton: { backgroundColor: '#333', borderWidth: 1, borderColor: '#E50914' },
  outlineButton: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#fff' },
  text: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  outlineText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});

export default CustomButton;