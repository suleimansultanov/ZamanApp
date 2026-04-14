import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, Share, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SIZES } from '../constants/theme';
import { useLanguage } from '../i18n/LanguageContext';
import { fetchPost } from '../services/wordpress';
import LoadingSpinner from '../components/LoadingSpinner';
import HtmlContent from '../components/HtmlContent';

export default function PostDetailScreen({ route }) {
  const { postId } = route.params;
  const { lang } = useLanguage();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPost();
  }, [postId]);

  async function loadPost() {
    try {
      setLoading(true);
      const data = await fetchPost(postId);
      setPost(data);
    } catch (e) {
      console.warn('Failed to load post:', e);
    } finally {
      setLoading(false);
    }
  }

  function handleShare() {
    if (post) {
      Share.share({
        title: post.title?.rendered,
        url: post.link,
        message: `${post.title?.rendered}\n${post.link}`,
      });
    }
  }

  if (loading) return <LoadingSpinner />;
  if (!post) return null;

  const imageUrl = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {imageUrl && <Image source={{ uri: imageUrl }} style={styles.image} />}

      <View style={styles.content}>
        <View style={styles.meta}>
          <Text style={styles.date}>
            {new Date(post.date).toLocaleDateString(
              lang === 'en' ? 'en-US' : 'ru-RU',
              { year: 'numeric', month: 'long', day: 'numeric' }
            )}
          </Text>
          <TouchableOpacity onPress={handleShare}>
            <Ionicons name="share-outline" size={22} color={COLORS.accent} />
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>{post.title?.rendered}</Text>

        <HtmlContent html={post.content?.rendered} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  image: {
    width: '100%',
    height: 220,
    backgroundColor: COLORS.grayLight,
  },
  content: {
    padding: SIZES.padding,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  date: {
    ...FONTS.small,
  },
  title: {
    ...FONTS.h2,
    marginBottom: 20,
    lineHeight: 30,
  },
});
