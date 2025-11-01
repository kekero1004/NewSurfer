/**
 * API 설정 타입
 */
export interface ApiConfig {
  naverClientId: string;
  naverClientSecret: string;
}

/**
 * 이메일 설정 타입
 */
export interface EmailConfig {
  smtpServer: string;
  smtpPort: number;
  email: string;
  password: string;
  recipient: string;
}

/**
 * 화면 설정 타입
 */
export interface DisplayConfig {
  theme: 'light' | 'dark' | 'auto';
  defaultViewMode: 'card' | 'list';
  fontSize: 'small' | 'medium' | 'large';
  cardStyle: 'modern' | 'classic' | 'minimal';
}

/**
 * 뉴스 설정 타입
 */
export interface NewsConfig {
  searchDays: number;
  articlesPerKeyword: number;
  autoRefresh: boolean;
  refreshInterval: number; // minutes
}

/**
 * 전체 앱 설정
 */
export interface AppConfig {
  api: ApiConfig;
  email: EmailConfig;
  display: DisplayConfig;
  news: NewsConfig;
}

/**
 * 설정 키
 */
export const CONFIG_KEYS = {
  API: 'api_config',
  EMAIL: 'email_config',
  DISPLAY: 'display_config',
  NEWS: 'news_config',
  BOOKMARKS: 'bookmarks',
  SEARCH_HISTORY: 'search_history',
} as const;
