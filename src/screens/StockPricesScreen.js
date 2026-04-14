import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SIZES } from '../constants/theme';
import { useLanguage } from '../i18n/LanguageContext';
import { fetchPosts } from '../services/wordpress';
import LoadingSpinner from '../components/LoadingSpinner';

// Category IDs from the WordPress API
const CATEGORY_MAP = {
  analytics: { ru: 67, en: 66 },
  transactions: { ru: 197, en: 197 },
  stockNews: { ru: 7, en: 7 },
  currency: { ru: 29, en: 29 },
};

const TABS = [
  { key: 'transactions', icon: 'swap-horizontal-outline' },
  { key: 'analytics', icon: 'analytics-outline' },
];

export default function StockPricesScreen({ navigation }) {
  const { t, lang } = useLanguage();
  const [activeTab, setActiveTab] = useState('transactions');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadPosts();
  }, [lang, activeTab]);

  async function loadPosts() {
    try {
      setLoading(true);
      const catId = CATEGORY_MAP[activeTab]?.[lang] || CATEGORY_MAP[activeTab]?.ru;
      const { posts: data } = await fetchPosts(lang, 1, 20, catId);
      setPosts(data);
    } catch (e) {
      console.warn('Failed to load stock posts:', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  function onRefresh() {
    setRefreshing(true);
    loadPosts();
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('stockPrices')}</Text>
        <Text style={styles.headerSubtitle}>
          {lang === 'ru'
            ? 'Биржевые цены акций и аналитика'
            : 'Stock exchange prices and analytics'}
        </Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, activeTab === tab.key && styles.tabActive]}
            onPress={() => setActiveTab(tab.key)}
          >
            <Ionicons
              name={tab.icon}
              size={18}
              color={activeTab === tab.key ? COLORS.white : COLORS.text}
            />
            <Text
              style={[styles.tabText, activeTab === tab.key && styles.tabTextActive]}
            >
              {t(tab.key)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Posts */}
      {loading ? (
        <LoadingSpinner />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.accent]} />
          }
        >
          {posts.length === 0 ? (
            <View style={styles.empty}>
              <Ionicons name="bar-chart-outline" size={48} color={COLORS.grayMedium} />
              <Text style={styles.emptyText}>
                {lang === 'ru' ? 'Нет данных' : 'No data available'}
              </Text>
            </View>
          ) : (
            posts.map((post, index) => (
              <TouchableOpacity
                key={post.id}
                style={styles.card}
                onPress={() =>
                  navigation.navigate('NewsTab', {
                    screen: 'PostDetail',
                    params: { postId: post.id },
                  })
                }
              >
                <View style={styles.cardNumber}>
                  <Text style={styles.cardNumberText}>{index + 1}</Text>
                </View>
                <View style={styles.cardContent}>
                  <Text style={styles.cardDate}>
                    {new Date(post.date).toLocaleDateString(
                      lang === 'en' ? 'en-US' : 'ru-RU',
                      { year: 'numeric', month: 'short', day: 'numeric' }
                    )}
                  </Text>
                  <Text style={styles.cardTitle} numberOfLines={2}>
                    {post.title?.rendered}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={COLORS.grayMedium} />
              </TouchableOpacity>
            ))
          )}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.primary,
    padding: SIZES.paddingLarge,
    paddingTop: 20,
  },
  headerTitle: {
    ...FONTS.h1,
    marginBottom: 6,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
  },
  tabs: {
    flexDirection: 'row',
    padding: SIZES.padding,
    gap: 10,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: SIZES.radiusSmall,
    backgroundColor: COLORS.grayLight,
  },
  tabActive: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  tabTextActive: {
    color: COLORS.white,
  },
  listContent: {
    padding: SIZES.padding,
    paddingTop: 0,
    gap: 8,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusSmall,
    padding: 14,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  cardNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.accentLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardNumberText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.accent,
  },
  cardContent: {
    flex: 1,
  },
  cardDate: {
    ...FONTS.small,
    marginBottom: 2,
  },
  cardTitle: {
    ...FONTS.medium,
    fontSize: 14,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 60,
    gap: 12,
  },
  emptyText: {
    ...FONTS.medium,
    color: COLORS.grayMedium,
  },
});
