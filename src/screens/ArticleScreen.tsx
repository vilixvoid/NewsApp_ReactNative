import React, { useEffect, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View,
  StatusBar,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../navigation/types';
import { getArticles } from '../services/newsService';

import SearchBar from '../components/SearchBar';
import ArticleItem from '../components/ArticleItem';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'ArticleScreen'
>;

export default function ArticleScreen({ route, navigation }: Props) {
  const { source } = route.params;

  const [articles, setArticles] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchArticles(true);
  }, [query]);

  const fetchArticles = async (reset = false) => {
    try {
      setLoading(true);
      const res = await getArticles(source, query, reset ? 1 : page);
      setArticles(
        reset ? res.data.articles : [...articles, ...res.data.articles]
      );
      setPage((p) => p + 1);
    } catch {
      setError('Gagal memuat artikel');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#cc0000" barStyle="light-content" />

      {/* 🔴 CNN Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>TOP STORIES</Text>
        <Text style={styles.headerSubtitle}>{source.toUpperCase()}</Text>
      </View>

      {/* 🔍 Search */}
      <View style={styles.searchWrapper}>
        <SearchBar onChangeText={setQuery} />
      </View>

      {error && <ErrorState message={error} />}

      <FlatList
        data={articles}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={styles.list}
        onEndReached={() => fetchArticles()}
        renderItem={({ item }) => (
          <ArticleItem
            data={item}
            onPress={() =>
              navigation.navigate('WebviewNewsScreen', { url: item.url })
            }
          />
        )}
        ListFooterComponent={loading ? <Loading /> : null}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f4',
  },
  header: {
    backgroundColor: '#cc0000',
    paddingVertical: 18,
    paddingHorizontal: 20,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 1,
  },
  headerSubtitle: {
    color: '#ffdede',
    fontSize: 14,
    marginTop: 4,
    fontWeight: '600',
  },
  searchWrapper: {
    backgroundColor: '#f4f4f4',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
});
