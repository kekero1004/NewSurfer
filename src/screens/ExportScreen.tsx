import React, {useState} from 'react';
import {View, StyleSheet, ScrollView, Alert} from 'react-native';
import {
  Button,
  Text,
  Surface,
  useTheme,
  List,
  Checkbox,
  Divider,
} from 'react-native-paper';
import Share from 'react-native-share';
import {useAppSelector} from '../store';
import {NewsArticle} from '../types/news';
import {MainTabScreenProps} from '../types/navigation';

type ExportScreenProps = MainTabScreenProps<'Export'>;

export const ExportScreen: React.FC<ExportScreenProps> = () => {
  const theme = useTheme();
  const {articles, bookmarks} = useAppSelector(state => state.news);

  const [selectedArticles, setSelectedArticles] = useState<string[]>([]);
  const [useBookmarks, setUseBookmarks] = useState(false);

  const currentArticles = useBookmarks ? bookmarks : articles;

  const handleSelectAll = () => {
    if (selectedArticles.length === currentArticles.length) {
      setSelectedArticles([]);
    } else {
      setSelectedArticles(currentArticles.map(a => a.id));
    }
  };

  const handleToggleArticle = (id: string) => {
    if (selectedArticles.includes(id)) {
      setSelectedArticles(selectedArticles.filter(aid => aid !== id));
    } else {
      setSelectedArticles([...selectedArticles, id]);
    }
  };

  const getSelectedArticlesList = (): NewsArticle[] => {
    return currentArticles.filter(a => selectedArticles.includes(a.id));
  };

  const generateTextContent = (): string => {
    const selected = getSelectedArticlesList();

    let content = `뉴스 목록 (${selected.length}개)\n`;
    content += `생성일시: ${new Date().toLocaleString('ko-KR')}\n\n`;
    content += '=' .repeat(50) + '\n\n';

    selected.forEach((article, index) => {
      content += `[${index + 1}] ${article.title}\n`;
      content += `출처: ${article.source}\n`;
      content += `키워드: ${article.keyword}\n`;
      content += `링크: ${article.link}\n`;
      if (article.description) {
        content += `내용: ${article.description}\n`;
      }
      content += '\n' + '-'.repeat(50) + '\n\n';
    });

    return content;
  };

  const generateHtmlContent = (): string => {
    const selected = getSelectedArticlesList();

    let html = `
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>뉴스 리포트</title>
    <style>
        body {
            font-family: 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif;
            max-width: 900px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f5f5f5;
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            border-radius: 10px;
            margin-bottom: 30px;
        }
        .article {
            background: white;
            padding: 20px;
            margin-bottom: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .article-title {
            font-size: 18px;
            font-weight: bold;
            color: #333;
            margin-bottom: 10px;
        }
        .article-meta {
            color: #666;
            font-size: 14px;
            margin-bottom: 10px;
        }
        .article-link {
            color: #667eea;
            text-decoration: none;
        }
        .keyword-badge {
            display: inline-block;
            background: #e3f2fd;
            color: #1976d2;
            padding: 4px 12px;
            border-radius: 12px;
            font-size: 12px;
            margin-right: 8px;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>📰 NewSurfer 뉴스 리포트</h1>
        <p>총 ${selected.length}개의 기사</p>
        <p>생성일시: ${new Date().toLocaleString('ko-KR')}</p>
    </div>
`;

    selected.forEach((article, index) => {
      html += `
    <div class="article">
        <div class="article-title">${index + 1}. ${article.title}</div>
        <div class="article-meta">
            <span class="keyword-badge">${article.keyword}</span>
            <span>${article.source}</span>
            ${article.publishDate ? ` • ${new Date(article.publishDate).toLocaleDateString('ko-KR')}` : ''}
        </div>
        ${article.description ? `<p>${article.description}</p>` : ''}
        <a href="${article.link}" class="article-link" target="_blank">기사 보기 →</a>
    </div>
`;
    });

    html += `
</body>
</html>
`;

    return html;
  };

  const handleShareText = async () => {
    if (selectedArticles.length === 0) {
      Alert.alert('알림', '공유할 기사를 선택하세요.');
      return;
    }

    try {
      const content = generateTextContent();

      await Share.open({
        title: '뉴스 공유',
        message: content,
        subject: `NewSurfer 뉴스 (${selectedArticles.length}개)`,
      });
    } catch (error: any) {
      if (error.message !== 'User did not share') {
        Alert.alert('오류', '공유하는 중 오류가 발생했습니다.');
      }
    }
  };

  const handleShareHtml = async () => {
    if (selectedArticles.length === 0) {
      Alert.alert('알림', '내보낼 기사를 선택하세요.');
      return;
    }

    try {
      const html = generateHtmlContent();

      // HTML을 파일로 저장하고 공유하는 로직
      // React Native에서는 파일 시스템 접근이 필요
      // 여기서는 간단히 텍스트로 공유
      await Share.open({
        title: 'HTML 내보내기',
        message: html,
        subject: `NewSurfer 뉴스 리포트`,
      });
    } catch (error: any) {
      if (error.message !== 'User did not share') {
        Alert.alert('오류', 'HTML 내보내기 중 오류가 발생했습니다.');
      }
    }
  };

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <Surface style={styles.header} elevation={2}>
        <Text variant="headlineSmall" style={styles.headerTitle}>
          📤 내보내기 & 공유
        </Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          뉴스를 선택하여 공유하거나 내보내기
        </Text>
      </Surface>

      <ScrollView style={styles.content}>
        <Surface style={styles.section} elevation={1}>
          <View style={styles.controls}>
            <Button
              mode={useBookmarks ? 'contained' : 'outlined'}
              onPress={() => {
                setUseBookmarks(!useBookmarks);
                setSelectedArticles([]);
              }}
              icon={useBookmarks ? 'bookmark' : 'newspaper'}
              style={styles.sourceButton}>
              {useBookmarks ? '북마크' : '검색 결과'}
            </Button>

            <Button
              mode="outlined"
              onPress={handleSelectAll}
              icon={
                selectedArticles.length === currentArticles.length
                  ? 'checkbox-marked'
                  : 'checkbox-blank-outline'
              }>
              전체 선택
            </Button>
          </View>

          <Divider style={styles.divider} />

          <Text variant="bodyMedium" style={styles.countText}>
            {selectedArticles.length}개 선택 / 총 {currentArticles.length}개
          </Text>

          {currentArticles.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text variant="bodyLarge" style={styles.emptyText}>
                {useBookmarks
                  ? '저장된 북마크가 없습니다'
                  : '검색된 뉴스가 없습니다'}
              </Text>
            </View>
          ) : (
            currentArticles.map(article => (
              <List.Item
                key={article.id}
                title={article.title}
                titleNumberOfLines={2}
                description={`${article.source} • ${article.keyword}`}
                left={() => (
                  <Checkbox
                    status={
                      selectedArticles.includes(article.id)
                        ? 'checked'
                        : 'unchecked'
                    }
                    onPress={() => handleToggleArticle(article.id)}
                  />
                )}
                onPress={() => handleToggleArticle(article.id)}
                style={styles.listItem}
              />
            ))
          )}
        </Surface>

        <Surface style={styles.section} elevation={1}>
          <List.Subheader>내보내기 옵션</List.Subheader>

          <Button
            mode="contained"
            onPress={handleShareText}
            icon="share-variant"
            style={styles.exportButton}
            disabled={selectedArticles.length === 0}>
            텍스트로 공유
          </Button>

          <Button
            mode="contained"
            onPress={handleShareHtml}
            icon="file-document"
            style={styles.exportButton}
            disabled={selectedArticles.length === 0}>
            HTML로 내보내기
          </Button>

          <Text variant="bodySmall" style={styles.infoText}>
            💡 선택한 기사를 다양한 형식으로 공유하거나 내보낼 수 있습니다.
          </Text>
        </Surface>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
  },
  headerTitle: {
    marginBottom: 8,
  },
  headerSubtitle: {
    color: '#666',
  },
  content: {
    flex: 1,
  },
  section: {
    margin: 12,
    padding: 16,
    borderRadius: 12,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sourceButton: {
    flex: 1,
    marginRight: 8,
  },
  divider: {
    marginVertical: 12,
  },
  countText: {
    marginBottom: 12,
    color: '#666',
  },
  listItem: {
    paddingVertical: 4,
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    color: '#999',
    textAlign: 'center',
  },
  exportButton: {
    marginBottom: 12,
  },
  infoText: {
    color: '#666',
    marginTop: 8,
    textAlign: 'center',
  },
});
