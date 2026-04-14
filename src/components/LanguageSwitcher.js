import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';
import { useLanguage } from '../i18n/LanguageContext';

const LANGUAGES = [
  { code: 'ru', label: 'RU', flag: '🇷🇺' },
  { code: 'en', label: 'EN', flag: '🇬🇧' },
  { code: 'kg', label: 'KG', flag: '🇰🇬' },
];

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <View style={styles.container}>
      {LANGUAGES.map((l) => (
        <TouchableOpacity
          key={l.code}
          style={[styles.button, lang === l.code && styles.active]}
          onPress={() => setLang(l.code)}
        >
          <Text style={[styles.label, lang === l.code && styles.activeLabel]}>
            {l.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 4,
  },
  button: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    backgroundColor: 'transparent',
  },
  active: {
    backgroundColor: COLORS.accent,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.grayMedium,
  },
  activeLabel: {
    color: COLORS.white,
  },
});
