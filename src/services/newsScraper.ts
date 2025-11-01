import axios from 'axios';
import {NewsArticle, NewsSearchParams, NewsSource} from '../types/news';
import {getApiConfig} from '../utils/storage';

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
        display: limit,
        start: 1,
        sort: 'date',
      },
      headers: {
        'X-Naver-Client-Id': apiConfig.naverClientId,
        'X-Naver-Client-Secret': apiConfig.naverClientSecret,
      },
      timeout: 10000,
    });

    const items = response.data.items || [];

    return items.map((item: any, index: number) => ({
      id: `naver-${keyword}-${index}-${Date.now()}`,
      keyword,
      title: item.title
        .replace(/<b>/g, '')
        .replace(/<\/b>/g, '')
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, '&')
        .trim(),
      link: item.link || item.originallink || '',
      source: 'Naver News',
      category: '일반',
      description: item.description
        ?.replace(/<b>/g, '')
        .replace(/<\/b>/g, '')
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, '&')
        .trim(),
      publishDate: item.pubDate,
      image: '',
      isBookmarked: false,
    }));
  } catch (error: any) {
    console.error('[scrapeNaverNews] Error:', error.message);

    if (error.response?.status === 401) {
      throw new Error('네이버 API 인증 실패. API 키를 확인하세요.');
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
      timeout: 10000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36',
      },
    });

    // RSS XML 파싱 (간단한 정규식 사용)
    const xmlData = response.data;
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    const items = [];
    let match;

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
          id: `google-${keyword}-${i}-${Date.now()}`,
          keyword,
          title: titleMatch[1].trim(),
          link: linkMatch[1].trim(),
          source: sourceMatch ? sourceMatch[1].trim() : 'Google News',
          category: '일반',
          publishDate: pubDateMatch ? pubDateMatch[1] : undefined,
          image: '',
          isBookmarked: false,
        });
      }
    }

    return articles;
  } catch (error: any) {
    console.error('[scrapeGoogleNews] Error:', error.message);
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
      timeout: 10000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36',
      },
    });

    const html = response.data;

    // 간단한 HTML 파싱 (정규식 사용)
    // 실제 프로덕션에서는 cheerio 같은 라이브러리 사용 권장
    const titleRegex = /<a[^>]*class="tit-g clamp-g"[^>]*>(.*?)<\/a>/g;
    const linkRegex = /<a[^>]*class="tit-g clamp-g"[^>]*href="([^"]*)">/g;

    const articles: NewsArticle[] = [];
    let titleMatch;
    let linkMatch;
    let index = 0;

    while (
      (titleMatch = titleRegex.exec(html)) !== null &&
      (linkMatch = linkRegex.exec(html)) !== null &&
      index < limit
    ) {
      articles.push({
        id: `daum-${keyword}-${index}-${Date.now()}`,
        keyword,
        title: titleMatch[1]
          .replace(/<[^>]*>/g, '')
          .replace(/&quot;/g, '"')
          .replace(/&amp;/g, '&')
          .trim(),
        link: linkMatch[1].trim(),
        source: 'Daum',
        category: '일반',
        image: '',
        isBookmarked: false,
      });
      index++;
    }

    return articles;
  } catch (error: any) {
    console.error('[scrapeDaumNews] Error:', error.message);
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
