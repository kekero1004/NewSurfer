import React from 'react';
import {View, StyleSheet, TouchableOpacity, Linking} from 'react-native';
import {List, IconButton, Text, useTheme, Chip} from 'react-native-paper';
import {NewsArticle} from '../types/news';
import {useAppDispatch, useAppSelector} from '../store';
import {toggleBookmark} from '../store/newsSlice';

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

  const isBookmarked = bookmarks.some(b => b.id === article.id);

  const handleBookmark = () => {
    dispatch(toggleBookmark(article));
  };

  const handleOpenLink = () => {
    if (article.link) {
      Linking.openURL(article.link);
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diff = now.getTime() - date.getTime();
      const hours = Math.floor(diff / (1000 * 60 * 60));

      if (hours < 1) return '방금';
      if (hours < 24) return `${hours}시간`;
      if (hours < 48) return '어제';
      return date.toLocaleDateString('ko-KR', {
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return '';
    }
  };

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
                {formatDate(article.publishDate)}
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
