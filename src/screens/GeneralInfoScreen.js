import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SIZES } from '../constants/theme';
import { useLanguage } from '../i18n/LanguageContext';
import { fetchPage } from '../services/wordpress';
import HtmlContent from '../components/HtmlContent';
import LoadingSpinner from '../components/LoadingSpinner';

const PAGE_IDS = { ru: 2225, en: 2292, kg: 2225 };

export default function GeneralInfoScreen() {
  const { t, lang } = useLanguage();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadPage();
  }, [lang]);

  async function loadPage() {
    try {
      setLoading(true);
      const data = await fetchPage(PAGE_IDS[lang] || PAGE_IDS.ru);
      setPage(data);
    } catch (e) {
      console.warn('Failed to load general info:', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  function onRefresh() {
    setRefreshing(true);
    loadPage();
  }

  if (loading) return <LoadingSpinner />;

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.accent]} />
      }
    >
      <View style={styles.header}>
        <Ionicons name="information-circle-outline" size={40} color={COLORS.accent} />
        <Text style={styles.headerTitle}>{page?.title?.rendered || t('generalInfo')}</Text>
      </View>

      <View style={styles.content}>
        {page?.content?.rendered ? (
          <HtmlContent html={page.content.rendered} />
        ) : (
          <View style={styles.empty}>
            <Ionicons name="document-text-outline" size={48} color={COLORS.grayMedium} />
            <Text style={styles.emptyText}>
              {lang === 'ru' ? 'Нет данных' : 'No data available'}
            </Text>
          </View>
        )}
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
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
    paddingBottom: 28,
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    ...FONTS.h1,
    fontSize: 22,
    textAlign: 'center',
  },
  content: {
    padding: SIZES.padding,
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
