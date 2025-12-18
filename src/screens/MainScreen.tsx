import React from 'react';
import {
  FlatList,
  StyleSheet,
  View,
  Text,
  Pressable,
  StatusBar,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'MainScreen'
>;

const categories = [
  'business',
  'entertainment',
  'health',
  'science',
  'sports',
  'technology',
];

export default function MainScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#CC0000" />

      {/* ===== HEADER CNN ===== */}
      <View style={styles.header}>
        <Text style={styles.headerText}>CNN</Text>
      </View>

      {/* ===== HEADLINE ===== */}
      <Pressable
        style={styles.headlineCard}
        onPress={() =>
          navigation.navigate('SourceScreen', { category: 'general' })
        }
      >
        <Text style={styles.breaking}>BREAKING NEWS</Text>
        <Text style={styles.headlineTitle}>
          World leaders gather to discuss global economic recovery
        </Text>
      </Pressable>

      {/* ===== SECTION TITLE ===== */}
      <Text style={styles.sectionTitle}>Browse by Category</Text>

      {/* ===== CATEGORY LIST ===== */}
      <FlatList
        data={categories}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <Pressable
            style={styles.categoryItem}
            onPress={() =>
              navigation.navigate('SourceScreen', { category: item })
            }
          >
            <Text style={styles.categoryText}>
              {item.toUpperCase()}
            </Text>
            <Text style={styles.arrow}>›</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  /* HEADER */
  header: {
    height: 56,
    backgroundColor: '#CC0000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 1,
  },

  /* HEADLINE */
  headlineCard: {
    backgroundColor: '#111827',
    padding: 20,
  },
  breaking: {
    color: '#EF4444',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
  },
  headlineTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 28,
  },

  /* SECTION */
  sectionTitle: {
    marginTop: 16,
    marginBottom: 8,
    marginHorizontal: 16,
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },

  /* CATEGORY */
  categoryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  categoryText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  arrow: {
    fontSize: 22,
    color: '#9CA3AF',
  },
});
