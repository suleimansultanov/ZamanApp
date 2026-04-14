import axios from 'axios';
import { ENDPOINTS } from '../constants/api';

const api = axios.create({
  timeout: 15000,
});

const LANG_MAP = { ru: 'ru', en: 'en', kg: 'ky' };

export async function fetchPages(lang = 'ru', perPage = 100) {
  const { data } = await api.get(ENDPOINTS.pages, {
    params: { per_page: perPage, lang: LANG_MAP[lang] || lang },
  });
  return data;
}

export async function fetchPage(id) {
  const { data } = await api.get(`${ENDPOINTS.pages}/${id}`);
  return data;
}

export async function fetchPosts(lang = 'ru', page = 1, perPage = 20, categoryId = null) {
  const params = {
    per_page: perPage,
    page,
    lang: LANG_MAP[lang] || lang,
    _embed: true,
  };
  if (categoryId) params.categories = categoryId;
  const response = await api.get(ENDPOINTS.posts, { params });
  return {
    posts: response.data,
    totalPages: parseInt(response.headers['x-wp-totalpages'] || '1', 10),
    total: parseInt(response.headers['x-wp-total'] || '0', 10),
  };
}

export async function fetchPost(id) {
  const { data } = await api.get(`${ENDPOINTS.posts}/${id}`, {
    params: { _embed: true },
  });
  return data;
}

export async function fetchCategories(lang = 'ru') {
  const { data } = await api.get(ENDPOINTS.categories, {
    params: { per_page: 100, lang: LANG_MAP[lang] || lang },
  });
  return data;
}

export async function fetchMedia(id) {
  const { data } = await api.get(`${ENDPOINTS.media}/${id}`);
  return data;
}

export async function searchPosts(query, lang = 'ru') {
  const { data } = await api.get(ENDPOINTS.posts, {
    params: { search: query, lang: LANG_MAP[lang] || lang, _embed: true },
  });
  return data;
}
