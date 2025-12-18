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
import { getSources } from '../services/newsService';

import SearchBar from '../components/SearchBar';
import SourceItem from '../components/SourceItem';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'SourceScreen'
>;

export default function SourceScreen({ route, navigation }: Props) {
  const { category } = route.params;

  const [data, setData] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSources(true);
  }, [query]);

  const fetchSources = async (reset = false) => {
    try {
      setLoading(true);
      const res = await getSources(category, query, reset ? 1 : page);
      setData(reset ? res.data.sources : [...data, ...res.data.sources]);
      setPage((p) => p + 1);
    } catch {
      setError('Gagal memuat sumber berita');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#cc0000" barStyle="light-content" />

      {/* 🔴 CNN Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {category.toUpperCase()}
        </Text>
      </View>

      {/* 🔍 Search */}
      <View style={styles.searchWrapper}>
        <SearchBar onChangeText={setQuery} />
      </View>

      {error && <ErrorState message={error} />}

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        onEndReached={() => fetchSources()}
        renderItem={({ item }) => (
          <SourceItem
            data={item}
            onPress={() =>
              navigation.navigate('ArticleScreen', { source: item.id })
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
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 1,
  },
  searchWrapper: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f4f4f4',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
});
