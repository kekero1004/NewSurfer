import React, {useState, useEffect} from 'react';
import {View, StyleSheet, ScrollView, Alert} from 'react-native';
import {
  List,
  TextInput,
  Button,
  Switch,
  useTheme,
  Divider,
  SegmentedButtons,
  Text,
  Surface,
} from 'react-native-paper';
import {
  getApiConfig,
  setApiConfig,
  getDisplayConfig,
  setDisplayConfig,
  getNewsConfig,
  setNewsConfig,
  clearAllData,
} from '../utils/storage';
import {ApiConfig, DisplayConfig, NewsConfig} from '../types/config';

export const SettingsScreen: React.FC = () => {
  const theme = useTheme();

  // API Settings
  const [naverClientId, setNaverClientId] = useState('');
  const [naverClientSecret, setNaverClientSecret] = useState('');

  // Display Settings
  const [themeMode, setThemeMode] = useState<'light' | 'dark' | 'auto'>('auto');
  const [defaultViewMode, setDefaultViewMode] = useState<'card' | 'list'>(
    'card',
  );
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>(
    'medium',
  );

  // News Settings
  const [searchDays, setSearchDays] = useState(7);
  const [articlesPerKeyword, setArticlesPerKeyword] = useState(40);
  const [autoRefresh, setAutoRefresh] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const apiConfig = await getApiConfig();
      setNaverClientId(apiConfig.naverClientId);
      setNaverClientSecret(apiConfig.naverClientSecret);

      const displayConfig = await getDisplayConfig();
      setThemeMode(displayConfig.theme);
      setDefaultViewMode(displayConfig.defaultViewMode);
      setFontSize(displayConfig.fontSize);

      const newsConfig = await getNewsConfig();
      setSearchDays(newsConfig.searchDays);
      setArticlesPerKeyword(newsConfig.articlesPerKeyword);
      setAutoRefresh(newsConfig.autoRefresh);
    } catch (error) {
      console.error('Failed to load settings:', error);
    }
  };

  const saveApiSettings = async () => {
    try {
      const config: ApiConfig = {
        naverClientId,
        naverClientSecret,
      };
      await setApiConfig(config);
      Alert.alert('성공', 'API 설정이 저장되었습니다.');
    } catch (error) {
      Alert.alert('오류', 'API 설정 저장에 실패했습니다.');
    }
  };

  const saveDisplaySettings = async () => {
    try {
      const config: DisplayConfig = {
        theme: themeMode,
        defaultViewMode,
        fontSize,
        cardStyle: 'modern',
      };
      await setDisplayConfig(config);
      Alert.alert('성공', '화면 설정이 저장되었습니다.');
    } catch (error) {
      Alert.alert('오류', '화면 설정 저장에 실패했습니다.');
    }
  };

  const saveNewsSettings = async () => {
    try {
      const config: NewsConfig = {
        searchDays,
        articlesPerKeyword,
        autoRefresh,
        refreshInterval: 30,
      };
      await setNewsConfig(config);
      Alert.alert('성공', '뉴스 설정이 저장되었습니다.');
    } catch (error) {
      Alert.alert('오류', '뉴스 설정 저장에 실패했습니다.');
    }
  };

  const handleClearData = () => {
    Alert.alert(
      '데이터 삭제',
      '모든 설정과 북마크가 삭제됩니다. 계속하시겠습니까?',
      [
        {text: '취소', style: 'cancel'},
        {
          text: '삭제',
          style: 'destructive',
          onPress: async () => {
            try {
              await clearAllData();
              await loadSettings();
              Alert.alert('완료', '모든 데이터가 삭제되었습니다.');
            } catch (error) {
              Alert.alert('오류', '데이터 삭제에 실패했습니다.');
            }
          },
        },
      ],
    );
  };

  return (
    <ScrollView
      style={[styles.container, {backgroundColor: theme.colors.background}]}>
      {/* API Settings */}
      <Surface style={styles.section} elevation={1}>
        <List.Subheader>API 설정</List.Subheader>
        <TextInput
          label="네이버 Client ID"
          value={naverClientId}
          onChangeText={setNaverClientId}
          mode="outlined"
          style={styles.input}
          placeholder="네이버 개발자 센터에서 발급받은 Client ID"
        />
        <TextInput
          label="네이버 Client Secret"
          value={naverClientSecret}
          onChangeText={setNaverClientSecret}
          mode="outlined"
          style={styles.input}
          secureTextEntry
          placeholder="네이버 개발자 센터에서 발급받은 Client Secret"
        />
        <View style={styles.helpBox}>
          <Text variant="bodySmall" style={styles.helpText}>
            💡 네이버 API 키 발급:{'\n'}
            1. developers.naver.com 접속{'\n'}
            2. 애플리케이션 등록 → 검색 API 선택{'\n'}
            3. Client ID/Secret 복사하여 입력
          </Text>
        </View>
        <Button
          mode="contained"
          onPress={saveApiSettings}
          style={styles.button}>
          API 설정 저장
        </Button>
      </Surface>

      <Divider style={styles.divider} />

      {/* Display Settings */}
      <Surface style={styles.section} elevation={1}>
        <List.Subheader>화면 설정</List.Subheader>

        <View style={styles.settingItem}>
          <Text variant="bodyMedium">테마</Text>
          <SegmentedButtons
            value={themeMode}
            onValueChange={value => setThemeMode(value as any)}
            buttons={[
              {value: 'light', label: '라이트'},
              {value: 'dark', label: '다크'},
              {value: 'auto', label: '자동'},
            ]}
            style={styles.segmentedButtons}
          />
        </View>

        <View style={styles.settingItem}>
          <Text variant="bodyMedium">기본 뷰 모드</Text>
          <SegmentedButtons
            value={defaultViewMode}
            onValueChange={value => setDefaultViewMode(value as any)}
            buttons={[
              {value: 'card', label: '카드', icon: 'view-grid'},
              {value: 'list', label: '목록', icon: 'view-list'},
            ]}
            style={styles.segmentedButtons}
          />
        </View>

        <View style={styles.settingItem}>
          <Text variant="bodyMedium">글자 크기</Text>
          <SegmentedButtons
            value={fontSize}
            onValueChange={value => setFontSize(value as any)}
            buttons={[
              {value: 'small', label: '작게'},
              {value: 'medium', label: '보통'},
              {value: 'large', label: '크게'},
            ]}
            style={styles.segmentedButtons}
          />
        </View>

        <Button
          mode="contained"
          onPress={saveDisplaySettings}
          style={styles.button}>
          화면 설정 저장
        </Button>
      </Surface>

      <Divider style={styles.divider} />

      {/* News Settings */}
      <Surface style={styles.section} elevation={1}>
        <List.Subheader>뉴스 설정</List.Subheader>

        <View style={styles.settingItem}>
          <Text variant="bodyMedium">검색 기간 (일)</Text>
          <TextInput
            value={String(searchDays)}
            onChangeText={text => setSearchDays(Number(text) || 7)}
            keyboardType="numeric"
            mode="outlined"
            style={styles.smallInput}
          />
        </View>

        <View style={styles.settingItem}>
          <Text variant="bodyMedium">키워드별 기사 수</Text>
          <TextInput
            value={String(articlesPerKeyword)}
            onChangeText={text => setArticlesPerKeyword(Number(text) || 40)}
            keyboardType="numeric"
            mode="outlined"
            style={styles.smallInput}
          />
        </View>

        <List.Item
          title="자동 새로고침"
          right={() => (
            <Switch value={autoRefresh} onValueChange={setAutoRefresh} />
          )}
        />

        <Button
          mode="contained"
          onPress={saveNewsSettings}
          style={styles.button}>
          뉴스 설정 저장
        </Button>
      </Surface>

      <Divider style={styles.divider} />

      {/* Data Management */}
      <Surface style={styles.section} elevation={1}>
        <List.Subheader>데이터 관리</List.Subheader>
        <Button
          mode="outlined"
          onPress={handleClearData}
          textColor={theme.colors.error}
          style={styles.button}>
          모든 데이터 삭제
        </Button>
      </Surface>

      {/* App Info */}
      <View style={styles.footer}>
        <Text variant="bodySmall" style={styles.footerText}>
          NewSurfer Mobile v1.0.0
        </Text>
        <Text variant="bodySmall" style={styles.footerText}>
          © 2025 NewSurfer. All rights reserved.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    margin: 12,
    padding: 16,
    borderRadius: 12,
  },
  input: {
    marginBottom: 12,
  },
  smallInput: {
    width: 100,
  },
  button: {
    marginTop: 12,
  },
  divider: {
    marginVertical: 8,
  },
  settingItem: {
    marginBottom: 16,
  },
  segmentedButtons: {
    marginTop: 8,
  },
  helpBox: {
    backgroundColor: '#e3f2fd',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  helpText: {
    color: '#1565c0',
    lineHeight: 18,
  },
  footer: {
    alignItems: 'center',
    padding: 24,
  },
  footerText: {
    color: '#999',
    marginVertical: 2,
  },
});
