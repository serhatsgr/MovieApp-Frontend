import React from 'react';
import { View, TextInput, Text, StyleSheet, TextInputProps } from 'react-native';

interface Props extends TextInputProps {
  label?: string; // Label artık opsiyonel
  error?: string | null;
}

const CustomInput: React.FC<Props> = ({ label, error, style, ...props }) => {
  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      
      <TextInput
        style={[
          styles.input,
          error ? styles.inputError : null,
          style
        ]}
        placeholderTextColor="#666"
        {...props}
      />
      
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  label: { 
    marginBottom: 8, 
    fontWeight: '600', 
    color: '#B3B3B3', 
    fontSize: 14 
  },
  input: { 
    backgroundColor: '#333',
    borderRadius: 4, 
    padding: 16, 
    fontSize: 16, 
    color: '#fff',
    borderWidth: 0 
  },
  inputError: { 
    borderWidth: 1, 
    borderColor: '#E50914' 
  },
  errorText: { 
    color: '#E50914', 
    fontSize: 12, 
    marginTop: 4 
  },
});

export default CustomInput;