import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Source } from '../types/news';

interface Props {
  data: Source;
  onPress: () => void;
}

export default function SourceItem({ data, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Text style={styles.name}>{data.name}</Text>
      <Text style={styles.desc} numberOfLines={2}>
        {data.description}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 10,
    borderRadius: 8,
    elevation: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  desc: {
    fontSize: 13,
    color: '#666',
    marginTop: 5,
  },
});
