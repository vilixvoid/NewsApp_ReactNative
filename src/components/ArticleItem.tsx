import React from 'react';
import {
  TouchableOpacity,
  Text,
  Image,
  StyleSheet,
} from 'react-native';
import { Article } from '../types/news';

interface Props {
  data: Article;
  onPress: () => void;
}

export default function ArticleItem({ data, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      {data.urlToImage && (
        <Image source={{ uri: data.urlToImage }} style={styles.image} />
      )}
      <Text style={styles.title}>{data.title}</Text>
      <Text style={styles.desc} numberOfLines={2}>
        {data.description}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 3,
  },
  image: {
    height: 180,
    width: '100%',
  },
  title: {
    fontSize: 15,
    fontWeight: 'bold',
    margin: 10,
  },
  desc: {
    fontSize: 13,
    color: '#555',
    marginHorizontal: 10,
    marginBottom: 10,
  },
});
