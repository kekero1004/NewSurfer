import React, {useCallback, useMemo} from 'react';
import {View, StyleSheet, Alert, Linking} from 'react-native';
import {List, IconButton, Text, useTheme, Chip} from 'react-native-paper';
import {NewsArticle} from '../types/news';
import {useAppDispatch, useAppSelector} from '../store';
import {toggleBookmark} from '../store/newsSlice';
import {formatRelativeDate} from '../utils/dateUtils';

interface NewsListItemProps {
  article: NewsArticle;
  onPress?: () => void;
}

export const NewsListItem: React.FC<NewsListItemProps> = ({
  article,
  onPress,
}) => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const bookmarks = useAppSelector(state => state.news.bookmarks);

  const isBookmarked = useMemo(
    () => bookmarks.some(b => b.id === article.id),
    [bookmarks, article.id],
  );

  const formattedDate = useMemo(() => {
    const fullDate = formatRelativeDate(article.publishDate);
    // 목록 뷰에서는 짧은 형식으로 표시
    return fullDate.replace(' 전', '').replace('분', 'min').replace('시간', 'h');
  }, [article.publishDate]);

  const handleBookmark = useCallback(() => {
    dispatch(toggleBookmark(article));
  }, [dispatch, article]);

  const handleOpenLink = useCallback(async () => {
    if (article.link) {
      try {
        const canOpen = await Linking.canOpenURL(article.link);
        if (canOpen) {
          await Linking.openURL(article.link);
        } else {
          Alert.alert('오류', '링크를 열 수 없습니다.');
        }
      } catch (error) {
        console.error('[NewsListItem] Failed to open link:', error);
        Alert.alert('오류', '링크를 여는 중 오류가 발생했습니다.');
      }
    }
  }, [article.link]);

  return (
    <List.Item
      title={article.title}
      titleNumberOfLines={2}
      titleStyle={styles.title}
      description={() => (
        <View style={styles.descriptionContainer}>
          <Chip
            mode="outlined"
            compact
            style={styles.keywordChip}
            textStyle={styles.chipText}>
            {article.keyword}
          </Chip>
          <Text variant="bodySmall" style={styles.source}>
            {article.source}
          </Text>
          {article.publishDate && (
            <>
              <Text variant="bodySmall" style={styles.separator}>
                {' • '}
              </Text>
              <Text variant="bodySmall" style={styles.date}>
                {formattedDate}
              </Text>
            </>
          )}
        </View>
      )}
      left={() => (
        <View style={styles.leftContainer}>
          <IconButton
            icon={isBookmarked ? 'bookmark' : 'bookmark-outline'}
            size={20}
            onPress={handleBookmark}
            iconColor={isBookmarked ? theme.colors.primary : undefined}
          />
        </View>
      )}
      right={() => (
        <IconButton
          icon="chevron-right"
          size={20}
          onPress={onPress || handleOpenLink}
        />
      )}
      onPress={onPress || handleOpenLink}
      style={[styles.item, {borderBottomColor: theme.colors.outline}]}
    />
  );
};

const styles = StyleSheet.create({
  item: {
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  leftContainer: {
    justifyContent: 'center',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
    marginBottom: 6,
  },
  descriptionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    flexWrap: 'wrap',
  },
  keywordChip: {
    height: 22,
    marginRight: 8,
  },
  chipText: {
    fontSize: 10,
  },
  source: {
    fontSize: 11,
    color: '#666',
  },
  separator: {
    fontSize: 11,
    color: '#666',
  },
  date: {
    fontSize: 11,
    color: '#666',
  },
});
