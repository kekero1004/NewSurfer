import React, {useEffect} from 'react';
import {View, StyleSheet, FlatList} from 'react-native';
import {Text, useTheme, FAB} from 'react-native-paper';
import {NewsCard} from '../components/NewsCard';
import {NewsListItem} from '../components/NewsListItem';
import {useAppDispatch, useAppSelector} from '../store';
import {loadBookmarks, setViewMode} from '../store/newsSlice';
import {MainTabScreenProps} from '../types/navigation';

type BookmarksScreenProps = MainTabScreenProps<'Bookmarks'>;

export const BookmarksScreen: React.FC<BookmarksScreenProps> = () => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const {bookmarks, viewMode} = useAppSelector(state => state.news);

  useEffect(() => {
    dispatch(loadBookmarks());
  }, [dispatch]);

  const renderBookmarkItem = ({item}: {item: any}) => {
    if (viewMode === 'card') {
      return <NewsCard article={item} />;
    } else {
      return <NewsListItem article={item} />;
    }
  };

  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Text variant="displaySmall" style={styles.emptyIcon}>
        🔖
      </Text>
      <Text variant="headlineSmall" style={styles.emptyTitle}>
        저장된 뉴스가 없습니다
      </Text>
      <Text variant="bodyMedium" style={styles.emptyText}>
        관심 있는 뉴스를 북마크하여{'\n'}나중에 다시 읽어보세요
      </Text>
    </View>
  );

  const toggleViewMode = () => {
    dispatch(setViewMode(viewMode === 'card' ? 'list' : 'card'));
  };

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      {bookmarks.length > 0 && (
        <View style={styles.header}>
          <Text variant="bodyMedium" style={styles.countText}>
            총 {bookmarks.length}개의 북마크
          </Text>
        </View>
      )}

      <FlatList
        data={bookmarks}
        renderItem={renderBookmarkItem}
        keyExtractor={item => item.id}
        ListEmptyComponent={renderEmptyComponent}
        contentContainerStyle={
          bookmarks.length === 0 ? styles.emptyList : styles.list
        }
      />

      {bookmarks.length > 0 && (
        <FAB
          icon={viewMode === 'card' ? 'view-list' : 'view-grid'}
          style={[styles.fab, {backgroundColor: theme.colors.primary}]}
          onPress={toggleViewMode}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e0e0e0',
  },
  countText: {
    color: '#666',
  },
  list: {
    paddingBottom: 80,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 32,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyText: {
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
});
