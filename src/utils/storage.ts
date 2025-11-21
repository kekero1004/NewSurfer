import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  ApiConfig,
  EmailConfig,
  DisplayConfig,
  NewsConfig,
  CONFIG_KEYS,
} from '../types/config';
import {NewsArticle, NewsSource} from '../types/news';

/**
 * 기본 설정값
 */
const DEFAULT_API_CONFIG: ApiConfig = {
  naverClientId: '',
  naverClientSecret: '',
};

const DEFAULT_EMAIL_CONFIG: EmailConfig = {
  smtpServer: 'smtp.gmail.com',
  smtpPort: 587,
  email: '',
  password: '',
  recipient: '',
};

const DEFAULT_DISPLAY_CONFIG: DisplayConfig = {
  theme: 'auto',
  defaultViewMode: 'card',
  fontSize: 'medium',
  cardStyle: 'modern',
};

const DEFAULT_NEWS_CONFIG: NewsConfig = {
  searchDays: 7,
  articlesPerKeyword: 40,
  autoRefresh: false,
  refreshInterval: 30,
};

/**
 * 데이터 저장
 */
const setData = async <T>(key: string, value: T): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (error) {
    console.error(`[Storage] Error saving ${key}:`, error);
    throw error;
  }
};

/**
 * 데이터 불러오기
 */
const getData = async <T>(key: string, defaultValue: T): Promise<T> => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : defaultValue;
  } catch (error) {
    console.error(`[Storage] Error loading ${key}:`, error);
    return defaultValue;
  }
};

/**
 * 데이터 삭제
 */
const removeData = async (key: string): Promise<void> => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error(`[Storage] Error removing ${key}:`, error);
    throw error;
  }
};

/**
 * 모든 데이터 삭제
 */
export const clearAllData = async (): Promise<void> => {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.error('[Storage] Error clearing all data:', error);
    throw error;
  }
};

// API 설정
export const getApiConfig = async (): Promise<ApiConfig> => {
  return getData(CONFIG_KEYS.API, DEFAULT_API_CONFIG);
};

export const setApiConfig = async (config: ApiConfig): Promise<void> => {
  return setData(CONFIG_KEYS.API, config);
};

// 이메일 설정
export const getEmailConfig = async (): Promise<EmailConfig> => {
  return getData(CONFIG_KEYS.EMAIL, DEFAULT_EMAIL_CONFIG);
};

export const setEmailConfig = async (config: EmailConfig): Promise<void> => {
  return setData(CONFIG_KEYS.EMAIL, config);
};

// 화면 설정
export const getDisplayConfig = async (): Promise<DisplayConfig> => {
  return getData(CONFIG_KEYS.DISPLAY, DEFAULT_DISPLAY_CONFIG);
};

export const setDisplayConfig = async (
  config: DisplayConfig,
): Promise<void> => {
  return setData(CONFIG_KEYS.DISPLAY, config);
};

// 뉴스 설정
export const getNewsConfig = async (): Promise<NewsConfig> => {
  return getData(CONFIG_KEYS.NEWS, DEFAULT_NEWS_CONFIG);
};

export const setNewsConfig = async (config: NewsConfig): Promise<void> => {
  return setData(CONFIG_KEYS.NEWS, config);
};

// 북마크
export const getBookmarks = async (): Promise<NewsArticle[]> => {
  return getData(CONFIG_KEYS.BOOKMARKS, []);
};

export const setBookmarks = async (
  bookmarks: NewsArticle[],
): Promise<void> => {
  return setData(CONFIG_KEYS.BOOKMARKS, bookmarks);
};

export const addBookmark = async (article: NewsArticle): Promise<void> => {
  const bookmarks = await getBookmarks();
  const exists = bookmarks.some(b => b.id === article.id);

  if (!exists) {
    bookmarks.push({...article, isBookmarked: true});
    await setBookmarks(bookmarks);
  }
};

export const removeBookmark = async (articleId: string): Promise<void> => {
  const bookmarks = await getBookmarks();
  const filtered = bookmarks.filter(b => b.id !== articleId);
  await setBookmarks(filtered);
};

export const isBookmarked = async (articleId: string): Promise<boolean> => {
  const bookmarks = await getBookmarks();
  return bookmarks.some(b => b.id === articleId);
};

// 검색 히스토리
export const getSearchHistory = async (): Promise<string[]> => {
  return getData(CONFIG_KEYS.SEARCH_HISTORY, []);
};

export const addSearchHistory = async (keyword: string): Promise<void> => {
  const history = await getSearchHistory();

  // 중복 제거 및 최근 항목 앞에 추가
  const filtered = history.filter(k => k !== keyword);
  filtered.unshift(keyword);

  // 최대 20개까지만 저장
  const limited = filtered.slice(0, 20);

  await setData(CONFIG_KEYS.SEARCH_HISTORY, limited);
};

export const clearSearchHistory = async (): Promise<void> => {
  await setData(CONFIG_KEYS.SEARCH_HISTORY, []);
};

// 선택된 뉴스 소스
const SELECTED_SOURCES_KEY = 'selected_news_sources';
const DEFAULT_SOURCES: NewsSource[] = ['naver', 'google', 'daum'];

export const getSelectedSources = async (): Promise<NewsSource[]> => {
  return getData(SELECTED_SOURCES_KEY, DEFAULT_SOURCES);
};

export const setSelectedSources = async (
  sources: NewsSource[],
): Promise<void> => {
  return setData(SELECTED_SOURCES_KEY, sources);
};
