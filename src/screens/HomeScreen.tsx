import React, {useState, useEffect} from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  ScrollView,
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
import {fetchNews, setViewMode, clearArticles} from '../store/newsSlice';
import {NewsSource} from '../types/news';
import {MainTabScreenProps} from '../types/navigation';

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

  const handleSearch = async (keywords: string[]) => {
    if (keywords.length === 0) {
      dispatch(clearArticles());
      return;
    }

    await dispatch(
      fetchNews({
        keywords,
        sources: selectedSources,
        limit: 40,
        days: 7,
      }),
    );
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    // Implement refresh logic
    setRefreshing(false);
  };

  const handleClear = () => {
    dispatch(clearArticles());
  };

  const renderNewsItem = ({item}: {item: any}) => {
    if (viewMode === 'card') {
      return <NewsCard article={item} />;
    } else {
      return <NewsListItem article={item} />;
    }
  };

  const renderEmptyComponent = () => {
    if (loading) {
      return (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" />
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
            • 여러 키워드를 추가할 수 있습니다
          </Text>
        </View>
      );
    }

    return null;
  };

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <Surface style={styles.header} elevation={2}>
        <SearchBar onSearch={handleSearch} onClear={handleClear} />

        <View style={styles.controls}>
          <SegmentedButtons
            value={viewMode}
            onValueChange={value => dispatch(setViewMode(value as any))}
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
        keyExtractor={item => item.id}
        ListEmptyComponent={renderEmptyComponent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        contentContainerStyle={
          filteredArticles.length === 0
            ? styles.emptyListContent
            : styles.listContent
        }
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
