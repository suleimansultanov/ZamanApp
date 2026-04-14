import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SIZES } from '../constants/theme';
import { CONTACT_INFO } from '../constants/api';
import { useLanguage } from '../i18n/LanguageContext';

export default function ContactsScreen() {
  const { t, lang } = useLanguage();

  function openPhone(phone) {
    Linking.openURL(`tel:${phone.replace(/[\s()-]/g, '')}`);
  }

  function openEmail() {
    Linking.openURL(`mailto:${CONTACT_INFO.email}`);
  }

  function openWhatsApp() {
    Linking.openURL(`https://wa.me/${CONTACT_INFO.whatsapp}`);
  }

  function openTelegram() {
    Linking.openURL(`https://t.me/${CONTACT_INFO.telegram}`);
  }

  function openMap() {
    const query = encodeURIComponent('Проспект Манас 12/2, Бишкек, Кыргызстан');
    Linking.openURL(`https://maps.google.com/?q=${query}`);
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="location-outline" size={40} color={COLORS.accent} />
        <Text style={styles.headerTitle}>{t('contacts')}</Text>
        <Text style={styles.headerSubtitle}>
          {lang === 'ru'
            ? 'Свяжитесь с нами удобным для вас способом'
            : lang === 'en'
            ? 'Contact us in any way convenient for you'
            : 'Биз менен ыңгайлуу жол менен байланышыңыз'}
        </Text>
      </View>

      {/* Phone Numbers */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('callUs')}</Text>
        {[CONTACT_INFO.phone1, CONTACT_INFO.phone2, CONTACT_INFO.phone3].map(
          (phone, i) => (
            <TouchableOpacity
              key={i}
              style={styles.contactRow}
              onPress={() => openPhone(phone)}
            >
              <View style={styles.iconCircle}>
                <Ionicons name="call-outline" size={20} color={COLORS.accent} />
              </View>
              <Text style={styles.contactText}>{phone}</Text>
              <Ionicons name="chevron-forward" size={18} color={COLORS.grayMedium} />
            </TouchableOpacity>
          )
        )}
      </View>

      {/* Messengers */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {lang === 'ru' ? 'Мессенджеры' : 'Messengers'}
        </Text>
        <TouchableOpacity style={styles.contactRow} onPress={openWhatsApp}>
          <View style={[styles.iconCircle, { backgroundColor: '#25D366' + '20' }]}>
            <Ionicons name="logo-whatsapp" size={20} color="#25D366" />
          </View>
          <Text style={styles.contactText}>WhatsApp</Text>
          <Ionicons name="chevron-forward" size={18} color={COLORS.grayMedium} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.contactRow} onPress={openTelegram}>
          <View style={[styles.iconCircle, { backgroundColor: '#0088cc' + '20' }]}>
            <Ionicons name="paper-plane-outline" size={20} color="#0088cc" />
          </View>
          <Text style={styles.contactText}>Telegram</Text>
          <Ionicons name="chevron-forward" size={18} color={COLORS.grayMedium} />
        </TouchableOpacity>
      </View>

      {/* Email */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('writeUs')}</Text>
        <TouchableOpacity style={styles.contactRow} onPress={openEmail}>
          <View style={styles.iconCircle}>
            <Ionicons name="mail-outline" size={20} color={COLORS.accent} />
          </View>
          <Text style={styles.contactText}>{CONTACT_INFO.email}</Text>
          <Ionicons name="chevron-forward" size={18} color={COLORS.grayMedium} />
        </TouchableOpacity>
      </View>

      {/* Address */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('ourAddress')}</Text>
        <TouchableOpacity style={styles.addressCard} onPress={openMap}>
          <Ionicons name="map-outline" size={24} color={COLORS.accent} />
          <Text style={styles.addressText}>{CONTACT_INFO.address}</Text>
          <View style={styles.mapButton}>
            <Ionicons name="navigate-outline" size={16} color={COLORS.white} />
            <Text style={styles.mapButtonText}>
              {lang === 'ru' ? 'Открыть карту' : 'Open map'}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Working Hours */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {lang === 'ru' ? 'Время работы' : 'Working hours'}
        </Text>
        <View style={styles.hoursCard}>
          <View style={styles.hoursRow}>
            <Text style={styles.hoursDay}>
              {lang === 'ru' ? 'Понедельник - Пятница' : 'Monday - Friday'}
            </Text>
            <Text style={styles.hoursTime}>09:00 - 18:00</Text>
          </View>
          <View style={styles.hoursDivider} />
          <View style={styles.hoursRow}>
            <Text style={styles.hoursDay}>
              {lang === 'ru' ? 'Суббота - Воскресенье' : 'Saturday - Sunday'}
            </Text>
            <Text style={[styles.hoursTime, { color: COLORS.error }]}>
              {lang === 'ru' ? 'Выходной' : 'Closed'}
            </Text>
          </View>
        </View>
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
    paddingTop: 24,
    paddingBottom: 30,
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    ...FONTS.h1,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
  },
  section: {
    padding: SIZES.padding,
    paddingBottom: 0,
  },
  sectionTitle: {
    ...FONTS.h3,
    marginBottom: 12,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusSmall,
    padding: 14,
    marginBottom: 8,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.accentLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactText: {
    ...FONTS.medium,
    flex: 1,
  },
  addressCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    padding: SIZES.paddingLarge,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  addressText: {
    ...FONTS.regular,
    lineHeight: 22,
    color: COLORS.textSecondary,
  },
  mapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.accent,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: SIZES.radiusSmall,
    alignSelf: 'flex-start',
  },
  mapButtonText: {
    color: COLORS.white,
    fontWeight: '600',
    fontSize: 14,
  },
  hoursCard: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  hoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  hoursDay: {
    ...FONTS.regular,
  },
  hoursTime: {
    ...FONTS.bold,
    color: COLORS.success,
  },
  hoursDivider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
});
