/**
 * 뉴스 기사 타입 정의
 */
export interface NewsArticle {
  id: string;
  keyword: string;
  title: string;
  link: string;
  source: string;
  category: string;
  image?: string;
  description?: string;
  publishDate?: string;
  isBookmarked?: boolean;
}

/**
 * 뉴스 소스 타입
 */
export type NewsSource = 'naver' | 'google' | 'daum';

/**
 * 뉴스 검색 파라미터
 */
export interface NewsSearchParams {
  keywords: string[];
  sources: NewsSource[];
  limit?: number;
  days?: number;
  sortBy?: 'date' | 'relevance';
}

/**
 * 뉴스 검색 결과
 */
export interface NewsSearchResult {
  articles: NewsArticle[];
  totalCount: number;
  keyword: string;
  source: NewsSource;
}

/**
 * 뉴스 필터 옵션
 */
export interface NewsFilter {
  keyword?: string;
  source?: NewsSource;
  category?: string;
  dateFrom?: Date;
  dateTo?: Date;
}

/**
 * 뉴스 정렬 옵션
 */
export type NewsSortOption = 'date' | 'title' | 'source';

/**
 * 뉴스 보기 모드
 */
export type NewsViewMode = 'card' | 'list';
