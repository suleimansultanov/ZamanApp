import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SIZES } from '../constants/theme';
import { useLanguage } from '../i18n/LanguageContext';
import { fetchPosts, fetchCategories } from '../services/wordpress';
import LoadingSpinner from '../components/LoadingSpinner';

export default function NewsScreen({ navigation }) {
  const { t, lang } = useLanguage();
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    loadCategories();
  }, [lang]);

  useEffect(() => {
    setPosts([]);
    setPage(1);
    loadPosts(1, true);
  }, [lang, selectedCategory]);

  async function loadCategories() {
    try {
      const data = await fetchCategories(lang);
      setCategories(data.filter((c) => c.count > 0));
    } catch (e) {
      console.warn('Failed to load categories:', e);
    }
  }

  async function loadPosts(pageNum = 1, reset = false) {
    try {
      if (reset) setLoading(true);
      else setLoadingMore(true);

      const { posts: newPosts, totalPages: tp } = await fetchPosts(
        lang,
        pageNum,
        15,
        selectedCategory
      );
      setPosts((prev) => (reset ? newPosts : [...prev, ...newPosts]));
      setTotalPages(tp);
      setPage(pageNum);
    } catch (e) {
      console.warn('Failed to load posts:', e);
    } finally {
      setLoading(false);
      setLoadingMore(false);
      setRefreshing(false);
    }
  }

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    loadPosts(1, true);
  }, [lang, selectedCategory]);

  function loadMorePosts() {
    if (!loadingMore && page < totalPages) {
      loadPosts(page + 1);
    }
  }

  function getFeaturedImage(post) {
    try {
      return post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
    } catch {
      return null;
    }
  }

  function renderPost({ item }) {
    const imageUrl = getFeaturedImage(item);
    return (
      <TouchableOpacity
        style={styles.postCard}
        onPress={() => navigation.navigate('PostDetail', { postId: item.id })}
      >
        {imageUrl && (
          <Image source={{ uri: imageUrl }} style={styles.postImage} />
        )}
        <View style={styles.postContent}>
          <Text style={styles.postDate}>
            {new Date(item.date).toLocaleDateString(
              lang === 'en' ? 'en-US' : 'ru-RU',
              { year: 'numeric', month: 'long', day: 'numeric' }
            )}
          </Text>
          <Text style={styles.postTitle} numberOfLines={3}>
            {item.title?.rendered}
          </Text>
          <Text style={styles.readMore}>
            {t('readMore')} →
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  if (loading) return <LoadingSpinner />;

  return (
    <View style={styles.container}>
      {/* Category Filters */}
      <FlatList
        horizontal
        data={[{ id: null, name: t('allNews') }, ...categories]}
        keyExtractor={(item) => String(item.id)}
        showsHorizontalScrollIndicator={false}
        style={styles.categoryList}
        contentContainerStyle={styles.categoryContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.categoryChip,
              selectedCategory === item.id && styles.categoryChipActive,
            ]}
            onPress={() => setSelectedCategory(item.id)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === item.id && styles.categoryTextActive,
              ]}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Posts List */}
      <FlatList
        data={posts}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderPost}
        contentContainerStyle={styles.listContent}
        onEndReached={loadMorePosts}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.accent]} />
        }
        ListFooterComponent={
          loadingMore ? (
            <View style={styles.loadingMore}>
              <LoadingSpinner />
            </View>
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="newspaper-outline" size={48} color={COLORS.grayMedium} />
            <Text style={styles.emptyText}>
              {lang === 'ru' ? 'Нет новостей' : 'No news'}
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  categoryList: {
    maxHeight: 56,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  categoryContent: {
    paddingHorizontal: SIZES.padding,
    paddingVertical: 10,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: COLORS.grayLight,
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.text,
  },
  categoryTextActive: {
    color: COLORS.white,
  },
  listContent: {
    padding: SIZES.padding,
    gap: 12,
  },
  postCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  postImage: {
    width: '100%',
    height: 180,
    backgroundColor: COLORS.grayLight,
  },
  postContent: {
    padding: SIZES.padding,
  },
  postDate: {
    ...FONTS.small,
    marginBottom: 6,
  },
  postTitle: {
    ...FONTS.h3,
    marginBottom: 8,
  },
  readMore: {
    color: COLORS.accent,
    fontWeight: '600',
    fontSize: 14,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
    gap: 12,
  },
  emptyText: {
    ...FONTS.medium,
    color: COLORS.grayMedium,
  },
  loadingMore: {
    paddingVertical: 20,
  },
});
