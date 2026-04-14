import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SIZES } from '../constants/theme';
import { useLanguage } from '../i18n/LanguageContext';
import { fetchPages } from '../services/wordpress';
import HtmlContent from '../components/HtmlContent';
import LoadingSpinner from '../components/LoadingSpinner';

const ABOUT_SECTIONS = [
  { icon: 'information-circle-outline', key: 'general', slugPatterns: ['о-компании', 'about'] },
  { icon: 'document-outline', key: 'licenses', slugPatterns: ['лицензи', 'license'] },
  { icon: 'stats-chart-outline', key: 'financial', slugPatterns: ['финансов', 'financial'] },
];

export default function AboutScreen() {
  const { t, lang } = useLanguage();
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedSection, setExpandedSection] = useState(null);

  useEffect(() => {
    loadPages();
  }, [lang]);

  async function loadPages() {
    try {
      setLoading(true);
      const data = await fetchPages(lang);
      setPages(data);
    } catch (e) {
      console.warn('Failed to load pages:', e);
    } finally {
      setLoading(false);
    }
  }

  function getPageContent(slugPatterns) {
    const page = pages.find((p) =>
      slugPatterns.some(
        (s) =>
          p.slug?.toLowerCase().includes(s) ||
          p.title?.rendered?.toLowerCase().includes(s)
      )
    );
    return page?.content?.rendered;
  }

  if (loading) return <LoadingSpinner />;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Company Header */}
      <View style={styles.header}>
        <Image
          source={{ uri: 'https://zamaninvest.kg/wp-content/uploads/2021/06/logo-zaman-white.png' }}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.headerTitle}>
          {lang === 'ru'
            ? 'ЗАО «Инвестиционная компания ЗАМАН»'
            : lang === 'en'
            ? 'Zaman Investment Company JSC'
            : '«ЗАМАН» инвестициялык компаниясы ЖАК'}
        </Text>
        <Text style={styles.headerSubtitle}>
          {lang === 'ru'
            ? 'Ваш надежный партнер на рынке ценных бумаг Кыргызской Республики'
            : lang === 'en'
            ? 'Your reliable partner in the securities market of the Kyrgyz Republic'
            : 'Кыргыз Республикасынын баалуу кагаздар рыногунда сиздин ишенимдүү өнөктөшүңүз'}
        </Text>
      </View>

      {/* Info Cards */}
      <View style={styles.infoCards}>
        <View style={styles.infoCard}>
          <Ionicons name="calendar-outline" size={28} color={COLORS.accent} />
          <Text style={styles.infoValue}>2012</Text>
          <Text style={styles.infoLabel}>
            {lang === 'ru' ? 'Год основания' : 'Founded'}
          </Text>
        </View>
        <View style={styles.infoCard}>
          <Ionicons name="shield-checkmark-outline" size={28} color={COLORS.accent} />
          <Text style={styles.infoValue}>
            {lang === 'ru' ? 'Лицензия' : 'Licensed'}
          </Text>
          <Text style={styles.infoLabel}>
            {lang === 'ru' ? 'Госфиннадзор КР' : 'Financial Regulator'}
          </Text>
        </View>
        <View style={styles.infoCard}>
          <Ionicons name="globe-outline" size={28} color={COLORS.accent} />
          <Text style={styles.infoValue}>
            {lang === 'ru' ? 'КФБ' : 'KSE'}
          </Text>
          <Text style={styles.infoLabel}>
            {lang === 'ru' ? 'Член биржи' : 'Exchange member'}
          </Text>
        </View>
      </View>

      {/* Company Description */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {lang === 'ru' ? 'О компании' : lang === 'en' ? 'About Company' : 'Компания жөнүндө'}
        </Text>
        <Text style={styles.description}>
          {lang === 'ru'
            ? 'ЗАО «Инвестиционная компания ЗАМАН» — профессиональный участник рынка ценных бумаг Кыргызской Республики. Компания оказывает полный спектр услуг на фондовом рынке: брокерские услуги, доверительное управление активами, корпоративное управление, инвестиционный консалтинг и многое другое.'
            : lang === 'en'
            ? 'Zaman Investment Company JSC is a professional participant of the securities market of the Kyrgyz Republic. The company provides a full range of services in the stock market: brokerage services, trust asset management, corporate governance, investment consulting and more.'
            : '«ЗАМАН» инвестициялык компаниясы — Кыргыз Республикасынын баалуу кагаздар рыногунун кесиптик катышуучусу.'}
        </Text>
      </View>

      {/* Dynamic Content from Pages */}
      {pages
        .filter((p) => p.content?.rendered && p.content.rendered.length > 100)
        .slice(0, 5)
        .map((page) => (
          <TouchableOpacity
            key={page.id}
            style={styles.pageCard}
            onPress={() =>
              setExpandedSection(expandedSection === page.id ? null : page.id)
            }
          >
            <View style={styles.pageHeader}>
              <Text style={styles.pageTitle}>{page.title?.rendered}</Text>
              <Ionicons
                name={expandedSection === page.id ? 'chevron-up' : 'chevron-down'}
                size={20}
                color={COLORS.accent}
              />
            </View>
            {expandedSection === page.id && (
              <View style={styles.pageContent}>
                <HtmlContent html={page.content.rendered} />
              </View>
            )}
          </TouchableOpacity>
        ))}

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
    paddingTop: 24,
    paddingBottom: 30,
    alignItems: 'center',
  },
  logo: {
    width: 150,
    height: 45,
    marginBottom: 16,
  },
  headerTitle: {
    ...FONTS.h1,
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.75)',
    textAlign: 'center',
    lineHeight: 20,
  },
  infoCards: {
    flexDirection: 'row',
    padding: SIZES.padding,
    gap: 10,
    marginTop: -20,
  },
  infoCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusSmall,
    padding: 14,
    alignItems: 'center',
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
  },
  infoLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  section: {
    padding: SIZES.padding,
  },
  sectionTitle: {
    ...FONTS.h2,
    marginBottom: 12,
  },
  description: {
    ...FONTS.regular,
    lineHeight: 24,
    color: COLORS.textSecondary,
  },
  pageCard: {
    backgroundColor: COLORS.card,
    marginHorizontal: SIZES.padding,
    marginBottom: 10,
    borderRadius: SIZES.radiusSmall,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  pageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SIZES.padding,
  },
  pageTitle: {
    ...FONTS.medium,
    flex: 1,
    marginRight: 10,
  },
  pageContent: {
    paddingHorizontal: SIZES.padding,
    paddingBottom: SIZES.padding,
  },
});
