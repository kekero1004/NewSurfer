import axios, {AxiosError} from 'axios';
import {NewsArticle, NewsSearchParams, NewsSource} from '../types/news';
import {getApiConfig} from '../utils/storage';
import {generateArticleId} from '../utils/idUtils';

/**
 * HTML 엔티티 디코딩
 */
const decodeHtmlEntities = (text: string): string => {
  return text
    .replace(/<b>/g, '')
    .replace(/<\/b>/g, '')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&apos;/g, "'")
    .replace(/<[^>]*>/g, '')
    .trim();
};

/**
 * 네이버 뉴스 API Item 타입
 */
interface NaverNewsItem {
  title: string;
  link: string;
  originallink?: string;
  description?: string;
  pubDate: string;
}

/**
 * 네이버 뉴스 API 스크래핑
 */
export const scrapeNaverNews = async (
  keyword: string,
  limit: number = 40,
): Promise<NewsArticle[]> => {
  try {
    const apiConfig = await getApiConfig();

    if (!apiConfig.naverClientId || !apiConfig.naverClientSecret) {
      console.warn('[Naver API] API keys not configured');
      return [];
    }

    const url = 'https://openapi.naver.com/v1/search/news.json';
    const response = await axios.get(url, {
      params: {
        query: keyword,
        display: Math.min(limit, 100), // 네이버 API 최대 100개
        start: 1,
        sort: 'date',
      },
      headers: {
        'X-Naver-Client-Id': apiConfig.naverClientId,
        'X-Naver-Client-Secret': apiConfig.naverClientSecret,
      },
      timeout: 15000, // 15초로 증가
    });

    const items: NaverNewsItem[] = response.data.items || [];

    return items.map((item, index) => ({
      id: generateArticleId('naver', keyword, index),
      keyword,
      title: decodeHtmlEntities(item.title),
      link: item.originallink || item.link || '',
      source: 'Naver News',
      category: '일반',
      description: item.description ? decodeHtmlEntities(item.description) : undefined,
      publishDate: item.pubDate,
      image: '',
      isBookmarked: false,
    }));
  } catch (error) {
    const axiosError = error as AxiosError;
    console.error('[scrapeNaverNews] Error:', axiosError.message);

    if (axiosError.response?.status === 401) {
      throw new Error('네이버 API 인증 실패. 설정에서 API 키를 확인하세요.');
    }

    if (axiosError.response?.status === 429) {
      throw new Error('네이버 API 요청 한도 초과. 잠시 후 다시 시도하세요.');
    }

    if (axiosError.code === 'ECONNABORTED') {
      console.warn('[Naver API] Timeout - returning empty results');
    }

    return [];
  }
};

/**
 * Google News RSS 스크래핑
 */
export const scrapeGoogleNews = async (
  keyword: string,
  limit: number = 40,
): Promise<NewsArticle[]> => {
  try {
    const encodedKeyword = encodeURIComponent(keyword);
    const rssUrl = `https://news.google.com/rss/search?q=${encodedKeyword}&hl=ko&gl=KR&ceid=KR:ko`;

    const response = await axios.get(rssUrl, {
      timeout: 15000, // 15초로 증가
      headers: {
        'User-Agent': 'Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36',
      },
    });

    // RSS XML 파싱 (간단한 정규식 사용)
    const xmlData: string = response.data;
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    const items: string[] = [];
    let match: RegExpExecArray | null;

    while ((match = itemRegex.exec(xmlData)) !== null) {
      items.push(match[1]);
    }

    const articles: NewsArticle[] = [];

    for (let i = 0; i < Math.min(items.length, limit); i++) {
      const item = items[i];

      const titleMatch = /<title><!\[CDATA\[(.*?)\]\]><\/title>/.exec(item);
      const linkMatch = /<link>(.*?)<\/link>/.exec(item);
      const pubDateMatch = /<pubDate>(.*?)<\/pubDate>/.exec(item);
      const sourceMatch = /<source.*?>(.*?)<\/source>/.exec(item);

      if (titleMatch && linkMatch) {
        articles.push({
          id: generateArticleId('google', keyword, i),
          keyword,
          title: decodeHtmlEntities(titleMatch[1]),
          link: linkMatch[1].trim(),
          source: sourceMatch ? decodeHtmlEntities(sourceMatch[1]) : 'Google News',
          category: '일반',
          publishDate: pubDateMatch ? pubDateMatch[1] : undefined,
          image: '',
          isBookmarked: false,
        });
      }
    }

    return articles;
  } catch (error) {
    const axiosError = error as AxiosError;
    console.error('[scrapeGoogleNews] Error:', axiosError.message);

    if (axiosError.code === 'ECONNABORTED') {
      console.warn('[Google News] Timeout - returning empty results');
    }

    return [];
  }
};

/**
 * Daum 뉴스 스크래핑
 */
export const scrapeDaumNews = async (
  keyword: string,
  limit: number = 40,
): Promise<NewsArticle[]> => {
  try {
    const url = 'https://search.daum.net/search';
    const response = await axios.get(url, {
      params: {
        w: 'news',
        q: keyword,
      },
      timeout: 15000, // 15초로 증가
      headers: {
        'User-Agent': 'Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36',
      },
    });

    const html: string = response.data;

    // 간단한 HTML 파싱 (정규식 사용)
    const titleRegex = /<a[^>]*class="tit-g clamp-g"[^>]*>(.*?)<\/a>/g;
    const linkRegex = /<a[^>]*class="tit-g clamp-g"[^>]*href="([^"]*)">/g;

    const articles: NewsArticle[] = [];
    let titleMatch: RegExpExecArray | null;
    let linkMatch: RegExpExecArray | null;
    let index = 0;

    while (
      (titleMatch = titleRegex.exec(html)) !== null &&
      (linkMatch = linkRegex.exec(html)) !== null &&
      index < limit
    ) {
      articles.push({
        id: generateArticleId('daum', keyword, index),
        keyword,
        title: decodeHtmlEntities(titleMatch[1]),
        link: linkMatch[1].trim(),
        source: 'Daum',
        category: '일반',
        image: '',
        isBookmarked: false,
      });
      index++;
    }

    return articles;
  } catch (error) {
    const axiosError = error as AxiosError;
    console.error('[scrapeDaumNews] Error:', axiosError.message);

    if (axiosError.code === 'ECONNABORTED') {
      console.warn('[Daum News] Timeout - returning empty results');
    }

    return [];
  }
};

/**
 * 모든 소스에서 뉴스 수집
 */
export const scrapeAllNews = async (
  params: NewsSearchParams,
): Promise<NewsArticle[]> => {
  const {keywords, sources, limit = 40} = params;

  const allArticles: NewsArticle[] = [];

  for (const keyword of keywords) {
    const promises: Promise<NewsArticle[]>[] = [];

    if (sources.includes('naver')) {
      promises.push(scrapeNaverNews(keyword, limit));
    }

    if (sources.includes('google')) {
      promises.push(scrapeGoogleNews(keyword, limit));
    }

    if (sources.includes('daum')) {
      promises.push(scrapeDaumNews(keyword, limit));
    }

    try {
      const results = await Promise.allSettled(promises);

      results.forEach(result => {
        if (result.status === 'fulfilled') {
          allArticles.push(...result.value);
        }
      });
    } catch (error) {
      console.error(`[scrapeAllNews] Error for keyword "${keyword}":`, error);
    }
  }

  // 중복 제거 (같은 제목)
  const uniqueArticles = allArticles.filter(
    (article, index, self) =>
      index === self.findIndex(a => a.title === article.title),
  );

  return uniqueArticles;
};

/**
 * 뉴스 소스별 스크래핑 함수 맵
 */
export const scraperMap: Record<
  NewsSource,
  (keyword: string, limit: number) => Promise<NewsArticle[]>
> = {
  naver: scrapeNaverNews,
  google: scrapeGoogleNews,
  daum: scrapeDaumNews,
};
