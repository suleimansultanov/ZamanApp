import React from 'react';
import { useWindowDimensions } from 'react-native';
import RenderHtml from 'react-native-render-html';
import { COLORS } from '../constants/theme';

export default function HtmlContent({ html }) {
  const { width } = useWindowDimensions();

  if (!html) return null;

  return (
    <RenderHtml
      contentWidth={width - 32}
      source={{ html }}
      baseStyle={{
        fontSize: 15,
        lineHeight: 24,
        color: COLORS.text,
      }}
      tagsStyles={{
        p: { marginBottom: 12 },
        h2: { fontSize: 20, fontWeight: '700', marginVertical: 12, color: COLORS.primary },
        h3: { fontSize: 18, fontWeight: '600', marginVertical: 10, color: COLORS.primary },
        a: { color: COLORS.link, textDecorationLine: 'none' },
        img: { borderRadius: 8 },
        table: { borderWidth: 1, borderColor: COLORS.border },
        th: { backgroundColor: COLORS.primary, color: COLORS.white, padding: 8 },
        td: { padding: 8, borderWidth: 0.5, borderColor: COLORS.border },
        li: { marginBottom: 4 },
      }}
    />
  );
}
