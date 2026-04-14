import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SIZES } from '../constants/theme';
import { useLanguage } from '../i18n/LanguageContext';
import { fetchPages } from '../services/wordpress';
import LoadingSpinner from '../components/LoadingSpinner';
import HtmlContent from '../components/HtmlContent';

const SERVICES = [
  {
    icon: 'bar-chart-outline',
    key: 'brokerageServices',
    slugs: ['брокерские-услуги', 'brokerage-services'],
  },
  {
    icon: 'briefcase-outline',
    key: 'trustManagement',
    slugs: ['доверительное-управление', 'trust-management'],
  },
  {
    icon: 'business-outline',
    key: 'corporateGovernance',
    slugs: ['корпоративное-управление', 'corporate-governance'],
  },
  {
    icon: 'scale-outline',
    key: 'islamicProducts',
    slugs: ['исламские-продукты', 'islamic-products'],
  },
  {
    icon: 'trending-up-outline',
    key: 'investmentConsulting',
    slugs: ['инвестиционный-консалтинг', 'investment-consulting'],
  },
  {
    icon: 'document-text-outline',
    key: 'legalSupport',
    slugs: ['юридическая-информационная', 'legal-support'],
  },
];

export default function ServicesScreen({ navigation }) {
  const { t, lang } = useLanguage();
  const [selectedService, setSelectedService] = useState(null);
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pageContent, setPageContent] = useState(null);

  useEffect(() => {
    loadPages();
  }, [lang]);

  async function loadPages() {
    try {
      const data = await fetchPages(lang);
      setPages(data);
    } catch (e) {
      console.warn('Failed to load pages:', e);
    }
  }

  function handleServicePress(service) {
    if (selectedService === service.key) {
      setSelectedService(null);
      setPageContent(null);
      return;
    }
    setSelectedService(service.key);

    const matchedPage = pages.find((p) =>
      service.slugs.some(
        (s) => p.slug?.includes(s) || p.title?.rendered?.toLowerCase().includes(s)
      )
    );

    if (matchedPage) {
      setPageContent(matchedPage.content?.rendered);
    } else {
      setPageContent(null);
    }
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('services')}</Text>
        <Text style={styles.subtitle}>
          {lang === 'ru'
            ? 'Финансовые инструменты, доступные ЗАО «Заман»'
            : lang === 'en'
            ? 'Financial instruments available at Zaman JSC'
            : 'ЖАК «Заман» жеткиликтүү финансылык инструменттер'}
        </Text>
      </View>

      <View style={styles.grid}>
        {SERVICES.map((service) => (
          <View key={service.key} style={{ width: '48%' }}>
            <TouchableOpacity
              style={[
                styles.card,
                selectedService === service.key && styles.cardActive,
              ]}
              onPress={() => handleServicePress(service)}
            >
              <Ionicons
                name={service.icon}
                size={36}
                color={selectedService === service.key ? COLORS.white : COLORS.primary}
              />
              <Text
                style={[
                  styles.cardText,
                  selectedService === service.key && styles.cardTextActive,
                ]}
              >
                {t(service.key)}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {selectedService && pageContent && (
        <View style={styles.contentSection}>
          <HtmlContent html={pageContent} />
        </View>
      )}

      {/* Investor sections */}
      <View style={styles.investorSection}>
        <TouchableOpacity style={styles.investorCard}>
          <Ionicons name="person-outline" size={28} color={COLORS.accent} />
          <Text style={styles.investorTitle}>{t('privatInvestors')}</Text>
          <Text style={styles.investorDesc}>
            {lang === 'ru'
              ? 'Покупка-продажа корпоративных акций и облигаций, государственных ценных бумаг и многое другое'
              : 'Purchase and sale of corporate shares, bonds, government securities and more'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.investorCard}>
          <Ionicons name="people-outline" size={28} color={COLORS.accent} />
          <Text style={styles.investorTitle}>{t('corpInvestors')}</Text>
          <Text style={styles.investorDesc}>
            {lang === 'ru'
              ? 'Покупка-продажа корпоративных акций и облигаций, ГЦБ, скупка и формирование крупных пакетов акций'
              : 'Purchase and sale of corporate shares, bonds, GS, buying up and forming large blocks of shares'}
          </Text>
        </TouchableOpacity>
      </View>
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
    paddingBottom: 24,
  },
  title: {
    ...FONTS.h1,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.75)',
    lineHeight: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: SIZES.padding,
    gap: 12,
  },
  card: {
    backgroundColor: COLORS.accentLight,
    borderRadius: SIZES.radius,
    padding: 20,
    alignItems: 'center',
    gap: 12,
    minHeight: 130,
    justifyContent: 'center',
  },
  cardActive: {
    backgroundColor: COLORS.primary,
  },
  cardText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
  },
  cardTextActive: {
    color: COLORS.white,
  },
  contentSection: {
    backgroundColor: COLORS.card,
    margin: SIZES.padding,
    padding: SIZES.padding,
    borderRadius: SIZES.radius,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  investorSection: {
    padding: SIZES.padding,
    gap: 12,
    paddingBottom: 30,
  },
  investorCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    padding: SIZES.paddingLarge,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  investorTitle: {
    ...FONTS.h3,
  },
  investorDesc: {
    ...FONTS.regular,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
});
