import React, {useCallback, useMemo} from 'react';
import {View, StyleSheet, TouchableOpacity, Linking, Alert} from 'react-native';
import {Card, Text, IconButton, Chip, useTheme} from 'react-native-paper';
import {NewsArticle} from '../types/news';
import {useAppDispatch, useAppSelector} from '../store';
import {toggleBookmark} from '../store/newsSlice';
import {formatRelativeDate} from '../utils/dateUtils';

interface NewsCardProps {
  article: NewsArticle;
  onPress?: () => void;
}

export const NewsCard: React.FC<NewsCardProps> = ({article, onPress}) => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const bookmarks = useAppSelector(state => state.news.bookmarks);

  const isBookmarked = useMemo(
    () => bookmarks.some(b => b.id === article.id),
    [bookmarks, article.id],
  );

  const formattedDate = useMemo(
    () => formatRelativeDate(article.publishDate),
    [article.publishDate],
  );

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
        console.error('[NewsCard] Failed to open link:', error);
        Alert.alert('오류', '링크를 여는 중 오류가 발생했습니다.');
      }
    }
  }, [article.link]);

  return (
    <Card
      style={[styles.card, {backgroundColor: theme.colors.surface}]}
      elevation={2}>
      <Card.Content>
        <View style={styles.header}>
          <Chip
            mode="outlined"
            style={styles.keywordChip}
            textStyle={styles.chipText}>
            {article.keyword}
          </Chip>
          <IconButton
            icon={isBookmarked ? 'bookmark' : 'bookmark-outline'}
            size={20}
            onPress={handleBookmark}
            iconColor={isBookmarked ? theme.colors.primary : undefined}
          />
        </View>

        <TouchableOpacity onPress={onPress || handleOpenLink}>
          <Text
            variant="titleMedium"
            style={styles.title}
            numberOfLines={3}
            ellipsizeMode="tail">
            {article.title}
          </Text>
        </TouchableOpacity>

        {article.description && (
          <Text
            variant="bodySmall"
            style={styles.description}
            numberOfLines={2}
            ellipsizeMode="tail">
            {article.description}
          </Text>
        )}

        <View style={styles.footer}>
          <View style={styles.source}>
            <Text variant="bodySmall" style={styles.sourceText}>
              {article.source}
            </Text>
            {article.publishDate && (
              <>
                <Text variant="bodySmall" style={styles.separator}>
                  {' • '}
                </Text>
                <Text variant="bodySmall" style={styles.dateText}>
                  {formattedDate}
                </Text>
              </>
            )}
          </View>
          <IconButton
            icon="open-in-new"
            size={16}
            onPress={handleOpenLink}
            style={styles.linkButton}
          />
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    margin: 8,
    borderRadius: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  keywordChip: {
    height: 28,
  },
  chipText: {
    fontSize: 12,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 8,
    lineHeight: 22,
  },
  description: {
    color: '#666',
    marginBottom: 12,
    lineHeight: 18,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  source: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  sourceText: {
    color: '#888',
    fontSize: 12,
  },
  separator: {
    color: '#888',
    fontSize: 12,
  },
  dateText: {
    color: '#888',
    fontSize: 12,
  },
  linkButton: {
    margin: 0,
  },
});
