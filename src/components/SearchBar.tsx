import React, { useMemo } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
} from 'react-native';
import Icon from '@react-native-vector-icons/ionicons';
import { debounce } from '../utils/debounce';

interface Props {
  onChangeText: (text: string) => void;
}

export default function SearchBar({ onChangeText }: Props) {
  const debouncedSearch = useMemo(
    () => debounce(onChangeText, 500),
    [onChangeText]
  );

  return (
    <View style={styles.container}>
      <Icon name="search-outline" size={20} color="#999" />
      <TextInput
        placeholder="Search breaking news..."
        placeholderTextColor="#999"
        style={styles.input}
        onChangeText={debouncedSearch}
        returnKeyType="search"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingHorizontal: 16,
    height: 48,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  input: {
    flex: 1,
    fontSize: 15,
    marginLeft: 10,
    color: '#222',
  },
});
