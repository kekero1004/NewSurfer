import React, {useState, useEffect, useCallback, useMemo, useRef} from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  ListRenderItem,
} from 'react-native';
import {
  FAB,
  SegmentedButtons,
  ActivityIndicator,
  Text,
  Surface,
  useTheme,
} from 'react-native-paper';
import {SearchBar} from '../components/SearchBar';
import {NewsCard} from '../components/NewsCard';
import {NewsListItem} from '../components/NewsListItem';
import {useAppDispatch, useAppSelector} from '../store';
import {fetchNews, setViewMode, clearArticles, loadBookmarks} from '../store/newsSlice';
import {NewsSource, NewsArticle, NewsViewMode} from '../types/news';
import {MainTabScreenProps} from '../types/navigation';
import {getSelectedSources, setSelectedSources as saveSelectedSources} from '../utils/storage';

type HomeScreenProps = MainTabScreenProps<'Home'>;

export const HomeScreen: React.FC<HomeScreenProps> = ({navigation}) => {
  const theme = useTheme();
  const dispatch = useAppDispatch();

  const {articles, filteredArticles, loading, error, viewMode} = useAppSelector(
    state => state.news,
  );

  const [selectedSources, setSelectedSources] = useState<NewsSource[]>([
    'naver',
    'google',
    'daum',
  ]);
  const [refreshing, setRefreshing] = useState(false);
  const currentKeywordsRef = useRef<string[]>([]);

  // 선택된 소스 및 북마크 로드
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const sources = await getSelectedSources();
        setSelectedSources(sources);
        dispatch(loadBookmarks());
      } catch (error) {
        console.error('[HomeScreen] Failed to load initial data:', error);
      }
    };
    loadInitialData();
  }, [dispatch]);

  // 소스 변경시 저장
  useEffect(() => {
    const saveSources = async () => {
      try {
        await saveSelectedSources(selectedSources);
      } catch (error) {
        console.error('[HomeScreen] Failed to save sources:', error);
      }
    };
    saveSources();
  }, [selectedSources]);

  const handleSearch = useCallback(
    async (keywords: string[]) => {
      if (keywords.length === 0) {
        dispatch(clearArticles());
        currentKeywordsRef.current = [];
        return;
      }

      currentKeywordsRef.current = keywords;
      await dispatch(
        fetchNews({
          keywords,
          sources: selectedSources,
          limit: 40,
          days: 7,
        }),
      );
    },
    [dispatch, selectedSources],
  );

  const handleRefresh = useCallback(async () => {
    if (currentKeywordsRef.current.length === 0) {
      setRefreshing(false);
      return;
    }

    setRefreshing(true);
    try {
      await dispatch(
        fetchNews({
          keywords: currentKeywordsRef.current,
          sources: selectedSources,
          limit: 40,
          days: 7,
        }),
      ).unwrap();
    } catch (error) {
      console.error('[HomeScreen] Refresh failed:', error);
    } finally {
      setRefreshing(false);
    }
  }, [dispatch, selectedSources]);

  const handleClear = useCallback(() => {
    dispatch(clearArticles());
    currentKeywordsRef.current = [];
  }, [dispatch]);

  const handleViewModeChange = useCallback(
    (value: string) => {
      dispatch(setViewMode(value as NewsViewMode));
    },
    [dispatch],
  );

  const renderNewsItem: ListRenderItem<NewsArticle> = useCallback(
    ({item}) => {
      if (viewMode === 'card') {
        return <NewsCard article={item} />;
      } else {
        return <NewsListItem article={item} />;
      }
    },
    [viewMode],
  );

  const keyExtractor = useCallback((item: NewsArticle) => item.id, []);

  const renderEmptyComponent = useCallback(() => {
    if (loading) {
      return (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" animating />
          <Text variant="bodyLarge" style={styles.loadingText}>
            뉴스를 검색하는 중...
          </Text>
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.centerContainer}>
          <Text variant="bodyLarge" style={styles.errorText}>
            ⚠️ {error}
          </Text>
          <Text variant="bodySmall" style={styles.errorHint}>
            설정에서 API 키를 확인하거나{'\n'}잠시 후 다시 시도해주세요
          </Text>
        </View>
      );
    }

    if (articles.length === 0) {
      return (
        <View style={styles.centerContainer}>
          <Text variant="headlineSmall" style={styles.emptyTitle}>
            📰 뉴스 검색
          </Text>
          <Text variant="bodyMedium" style={styles.emptyText}>
            키워드를 입력하여 최신 뉴스를 검색하세요
          </Text>
          <Text variant="bodySmall" style={styles.emptyHint}>
            • 네이버, 구글, 다음에서 검색합니다
          </Text>
          <Text variant="bodySmall" style={styles.emptyHint}>
            • 여러 키워드를 추가할 수 있습니다 (최대 10개)
          </Text>
          <Text variant="bodySmall" style={styles.emptyHint}>
            • 각 키워드당 최대 40개 기사를 가져옵니다
          </Text>
        </View>
      );
    }

    return null;
  }, [loading, error, articles.length]);

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <Surface style={styles.header} elevation={2}>
        <SearchBar onSearch={handleSearch} onClear={handleClear} />

        <View style={styles.controls}>
          <SegmentedButtons
            value={viewMode}
            onValueChange={handleViewModeChange}
            buttons={[
              {
                value: 'card',
                label: '카드',
                icon: 'view-grid',
              },
              {
                value: 'list',
                label: '목록',
                icon: 'view-list',
              },
            ]}
            style={styles.segmentedButtons}
          />
        </View>

        {articles.length > 0 && (
          <View style={styles.resultInfo}>
            <Text variant="bodySmall" style={styles.resultText}>
              총 {filteredArticles.length}개의 기사
            </Text>
          </View>
        )}
      </Surface>

      <FlatList
        data={filteredArticles}
        renderItem={renderNewsItem}
        keyExtractor={keyExtractor}
        ListEmptyComponent={renderEmptyComponent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[theme.colors.primary]}
          />
        }
        contentContainerStyle={
          filteredArticles.length === 0
            ? styles.emptyListContent
            : styles.listContent
        }
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        removeClippedSubviews={true}
      />

      <FAB
        icon="cog"
        style={[styles.fab, {backgroundColor: theme.colors.primary}]}
        onPress={() => navigation.navigate('Settings')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingBottom: 12,
  },
  controls: {
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  segmentedButtons: {
    marginVertical: 4,
  },
  resultInfo: {
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  resultText: {
    color: '#666',
  },
  listContent: {
    paddingBottom: 80,
  },
  emptyListContent: {
    flexGrow: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  loadingText: {
    marginTop: 16,
    color: '#666',
  },
  errorText: {
    color: '#d32f2f',
    textAlign: 'center',
    marginBottom: 8,
  },
  errorHint: {
    color: '#999',
    textAlign: 'center',
    lineHeight: 18,
  },
  emptyTitle: {
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyText: {
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
  },
  emptyHint: {
    color: '#999',
    textAlign: 'center',
    marginVertical: 2,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
});
