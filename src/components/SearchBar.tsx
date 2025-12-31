import React, { useRef, useEffect } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  value: string;
  onChangeText: (text: string) => void;
  onClear: () => void;
  autoFocus?: boolean;
}

const SearchBar: React.FC<Props> = ({ value, onChangeText, onClear, autoFocus = false }) => {
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (autoFocus) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [autoFocus]);

  return (
    <View style={styles.container}>
      <Ionicons name="search" size={20} color="#B3B3B3" style={styles.icon} />
      <TextInput
        ref={inputRef}
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder="Film, dizi veya tür ara..."
        placeholderTextColor="#B3B3B3"
        selectionColor="#E50914"
        returnKeyType="search"
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={onClear} hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
          <Ionicons name="close-circle" size={20} color="#B3B3B3" />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333',
    borderRadius: 6,
    paddingHorizontal: 12,
    height: 46,
    marginBottom: 16,
  },
  icon: { marginRight: 8 },
  input: {
    flex: 1,
    color: '#FFF',
    fontSize: 15,
    height: '100%',
  },
});

export default SearchBar;