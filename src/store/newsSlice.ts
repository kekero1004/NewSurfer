import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
import {NewsArticle, NewsSearchParams, NewsViewMode} from '../types/news';
import {scrapeAllNews} from '../services/newsScraper';
import {addBookmark, removeBookmark, getBookmarks} from '../utils/storage';

interface NewsState {
  articles: NewsArticle[];
  filteredArticles: NewsArticle[];
  bookmarks: NewsArticle[];
  loading: boolean;
  error: string | null;
  viewMode: NewsViewMode;
  selectedKeywords: string[];
  searchHistory: string[];
}

const initialState: NewsState = {
  articles: [],
  filteredArticles: [],
  bookmarks: [],
  loading: false,
  error: null,
  viewMode: 'card',
  selectedKeywords: [],
  searchHistory: [],
};

/**
 * 뉴스 검색 Async Thunk
 */
export const fetchNews = createAsyncThunk(
  'news/fetchNews',
  async (params: NewsSearchParams, {rejectWithValue}) => {
    try {
      const articles = await scrapeAllNews(params);
      return articles;
    } catch (error: any) {
      return rejectWithValue(error.message || '뉴스를 가져오는데 실패했습니다.');
    }
  },
);

/**
 * 북마크 로드 Async Thunk
 */
export const loadBookmarks = createAsyncThunk(
  'news/loadBookmarks',
  async () => {
    const bookmarks = await getBookmarks();
    return bookmarks;
  },
);

/**
 * 북마크 추가 Async Thunk
 */
export const toggleBookmark = createAsyncThunk(
  'news/toggleBookmark',
  async (article: NewsArticle, {getState}) => {
    const state = getState() as {news: NewsState};
    const isBookmarked = state.news.bookmarks.some(b => b.id === article.id);

    if (isBookmarked) {
      await removeBookmark(article.id);
      return {article, isBookmarked: false};
    } else {
      await addBookmark(article);
      return {article, isBookmarked: true};
    }
  },
);

const newsSlice = createSlice({
  name: 'news',
  initialState,
  reducers: {
    setViewMode: (state, action: PayloadAction<NewsViewMode>) => {
      state.viewMode = action.payload;
    },
    setSelectedKeywords: (state, action: PayloadAction<string[]>) => {
      state.selectedKeywords = action.payload;
    },
    filterArticles: (state, action: PayloadAction<string>) => {
      const searchText = action.payload.toLowerCase();
      if (searchText === '') {
        state.filteredArticles = state.articles;
      } else {
        state.filteredArticles = state.articles.filter(
          article =>
            article.title.toLowerCase().includes(searchText) ||
            article.source.toLowerCase().includes(searchText) ||
            article.keyword.toLowerCase().includes(searchText),
        );
      }
    },
    clearArticles: state => {
      state.articles = [];
      state.filteredArticles = [];
      state.error = null;
    },
    addSearchHistory: (state, action: PayloadAction<string>) => {
      const keyword = action.payload;
      const filtered = state.searchHistory.filter(k => k !== keyword);
      filtered.unshift(keyword);
      state.searchHistory = filtered.slice(0, 20);
    },
  },
  extraReducers: builder => {
    // fetchNews
    builder.addCase(fetchNews.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchNews.fulfilled, (state, action) => {
      state.loading = false;
      state.articles = action.payload;
      state.filteredArticles = action.payload;
    });
    builder.addCase(fetchNews.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // loadBookmarks
    builder.addCase(loadBookmarks.fulfilled, (state, action) => {
      state.bookmarks = action.payload;
    });

    // toggleBookmark
    builder.addCase(toggleBookmark.fulfilled, (state, action) => {
      const {article, isBookmarked} = action.payload;

      if (isBookmarked) {
        state.bookmarks.push({...article, isBookmarked: true});
      } else {
        state.bookmarks = state.bookmarks.filter(b => b.id !== article.id);
      }

      // Update articles
      state.articles = state.articles.map(a =>
        a.id === article.id ? {...a, isBookmarked} : a,
      );
      state.filteredArticles = state.filteredArticles.map(a =>
        a.id === article.id ? {...a, isBookmarked} : a,
      );
    });
  },
});

export const {
  setViewMode,
  setSelectedKeywords,
  filterArticles,
  clearArticles,
  addSearchHistory,
} = newsSlice.actions;

export default newsSlice.reducer;
