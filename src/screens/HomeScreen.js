import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Linking,
  TextInput,
  Alert,
  Image,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SIZES } from '../constants/theme';
import { CONTACT_INFO } from '../constants/api';
import { useLanguage } from '../i18n/LanguageContext';
import { fetchPosts } from '../services/wordpress';
import LoadingSpinner from '../components/LoadingSpinner';
import LanguageSwitcher from '../components/LanguageSwitcher';

const HERO_BG = 'https://zamaninvest.kg/wp-content/uploads/2023/09/DSC_8618.jpg';
const LOGO_URL = 'https://zamaninvest.kg/wp-content/uploads/2023/03/logo-orig.png';

const SERVICE_ICONS = [
  { icon: 'bar-chart-outline', key: 'brokerageServices' },
  { icon: 'briefcase-outline', key: 'trustManagement' },
  { icon: 'business-outline', key: 'corporateGovernance' },
  { icon: 'scale-outline', key: 'islamicProducts' },
  { icon: 'trending-up-outline', key: 'investmentConsulting' },
  { icon: 'document-text-outline', key: 'legalSupport' },
];

function TopNavBar() {
  return (
    <View style={styles.topNav}>
      <View style={styles.topNavRow}>
        <TouchableOpacity
          style={styles.topNavItem}
          onPress={() =>
            Linking.openURL(`tel:${CONTACT_INFO.phone1.replace(/[\s()-]/g, '')}`)
          }
        >
          <Ionicons name="call-outline" size={13} color={COLORS.accent} />
          <Text style={styles.topNavText}>{CONTACT_INFO.phone1}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.topNavItem}
          onPress={() => Linking.openURL(`mailto:${CONTACT_INFO.email}`)}
        >
          <Ionicons name="mail-outline" size={13} color={COLORS.accent} />
          <Text style={styles.topNavText}>{CONTACT_INFO.email}</Text>
        </TouchableOpacity>
      </View>
      <LanguageSwitcher />
    </View>
  );
}

function Header() {
  return (
    <View style={styles.headerBar}>
      <Image
        source={{ uri: LOGO_URL }}
        style={styles.headerLogo}
        resizeMode="contain"
      />
    </View>
  );
}

export default function HomeScreen({ navigation }) {
  const { t, lang } = useLanguage();
  const [recentPosts, setRecentPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [phone, setPhone] = useState('');

  useEffect(() => {
    loadRecentPosts();
  }, [lang]);

  async function loadRecentPosts() {
    try {
      setLoading(true);
      const { posts } = await fetchPosts(lang, 1, 5);
      setRecentPosts(posts);
    } catch (e) {
      console.warn('Failed to load posts:', e);
    } finally {
      setLoading(false);
    }
  }

  function handleCallPress() {
    Linking.openURL(`tel:${CONTACT_INFO.phone1.replace(/[\s()-]/g, '')}`);
  }

  function handleBuySell() {
    Linking.openURL(`https://wa.me/${CONTACT_INFO.whatsapp}`);
  }

  function handleSendPhone() {
    if (!phone.trim()) {
      Alert.alert('', t('phoneNumber'));
      return;
    }
    Linking.openURL(
      `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(
        `Здравствуйте! Мой номер: ${phone}. Прошу связаться со мной.`
      )}`
    );
    setPhone('');
  }

  return (
    <View style={styles.container}>
      <TopNavBar />
      <Header />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <ImageBackground
          source={{ uri: HERO_BG }}
          style={styles.hero}
          imageStyle={styles.heroImage}
        >
          <View style={styles.heroOverlay}>
            <Text style={styles.heroTitle}>{t('heroTitle')}</Text>
            <Text style={styles.heroSubtitle}>{t('heroSubtitle')}</Text>
            <TouchableOpacity style={styles.ctaButton} onPress={handleBuySell}>
              <Text style={styles.ctaText}>{t('buySellSecurities')}</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>

        {/* Services Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('services')}</Text>
          <View style={styles.servicesGrid}>
            {SERVICE_ICONS.map((service, index) => (
              <TouchableOpacity
                key={index}
                style={styles.serviceCard}
                onPress={() => navigation.navigate('ServicesTab')}
              >
                <Ionicons name={service.icon} size={32} color={COLORS.primary} />
                <Text style={styles.serviceText}>{t(service.key)}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent News */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('news')}</Text>
            <TouchableOpacity onPress={() => navigation.navigate('NewsTab')}>
              <Text style={styles.viewAll}>{t('allNews')} →</Text>
            </TouchableOpacity>
          </View>
          {loading ? (
            <LoadingSpinner />
          ) : (
            recentPosts.map((post) => (
              <TouchableOpacity
                key={post.id}
                style={styles.newsCard}
                onPress={() => navigation.navigate('NewsTab', {
                  screen: 'PostDetail',
                  params: { postId: post.id },
                })}
              >
                <Text style={styles.newsDate}>
                  {new Date(post.date).toLocaleDateString(lang === 'en' ? 'en-US' : 'ru-RU')}
                </Text>
                <Text style={styles.newsTitle}>{post.title?.rendered}</Text>
              </TouchableOpacity>
            ))
          )}
        </View>

        {/* Contact Form */}
        <View style={styles.contactSection}>
          <Text style={styles.contactTitle}>{t('questionsTitle')}</Text>
          <Text style={styles.contactSubtitle}>{t('questionsSubtitle')}</Text>
          <View style={styles.phoneForm}>
            <TextInput
              style={styles.phoneInput}
              placeholder={t('phoneNumber')}
              placeholderTextColor={COLORS.grayMedium}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
            <TouchableOpacity style={styles.sendButton} onPress={handleSendPhone}>
              <Text style={styles.sendButtonText}>{t('send')}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Contact Bar */}
        <View style={styles.quickContact}>
          <TouchableOpacity style={styles.quickBtn} onPress={handleCallPress}>
            <Ionicons name="call-outline" size={22} color={COLORS.white} />
            <Text style={styles.quickBtnText}>{CONTACT_INFO.phone1}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickBtn}
            onPress={() => Linking.openURL(`mailto:${CONTACT_INFO.email}`)}
          >
            <Ionicons name="mail-outline" size={22} color={COLORS.white} />
            <Text style={styles.quickBtnText}>{CONTACT_INFO.email}</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>{t('copyright')}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  // Top Nav Bar
  topNav: {
    backgroundColor: COLORS.primaryDark,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
  },
  topNavRow: {
    flexDirection: 'column',
    gap: 4,
  },
  topNavItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  topNavText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
  },
  // Header / Logo Bar
  headerBar: {
    backgroundColor: COLORS.white,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerLogo: {
    width: 200,
    height: 45,
  },
  // Hero
  hero: {
    height: 380,
  },
  heroImage: {
    resizeMode: 'cover',
  },
  heroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(27, 40, 56, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SIZES.paddingLarge,
  },
  heroTitle: {
    ...FONTS.h1,
    textAlign: 'center',
    marginBottom: 12,
  },
  heroSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
    paddingHorizontal: 10,
  },
  ctaButton: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: SIZES.radiusSmall,
  },
  ctaText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
  section: {
    padding: SIZES.padding,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    ...FONTS.h2,
    marginBottom: 16,
  },
  viewAll: {
    color: COLORS.accent,
    fontWeight: '600',
    marginBottom: 16,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  serviceCard: {
    width: '48%',
    backgroundColor: COLORS.accentLight,
    borderRadius: SIZES.radius,
    padding: 20,
    alignItems: 'center',
    gap: 10,
  },
  serviceText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'center',
  },
  newsCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusSmall,
    padding: SIZES.padding,
    marginBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.accent,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  newsDate: {
    ...FONTS.small,
    marginBottom: 4,
  },
  newsTitle: {
    ...FONTS.medium,
  },
  contactSection: {
    backgroundColor: COLORS.white,
    margin: SIZES.padding,
    padding: SIZES.paddingLarge,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  contactTitle: {
    ...FONTS.h2,
    marginBottom: 8,
  },
  contactSubtitle: {
    ...FONTS.regular,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 20,
  },
  phoneForm: {
    width: '100%',
    gap: 12,
  },
  phoneInput: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: SIZES.radiusSmall,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: COLORS.grayLight,
  },
  sendButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: SIZES.radiusSmall,
    alignItems: 'center',
  },
  sendButtonText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 16,
  },
  quickContact: {
    backgroundColor: COLORS.primary,
    marginHorizontal: SIZES.padding,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    gap: 12,
  },
  quickBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  quickBtnText: {
    color: COLORS.white,
    fontSize: 14,
  },
  footer: {
    padding: SIZES.paddingLarge,
    alignItems: 'center',
  },
  footerText: {
    ...FONTS.small,
  },
});
