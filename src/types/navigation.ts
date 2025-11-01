import {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import {CompositeScreenProps} from '@react-navigation/native';
import {StackScreenProps} from '@react-navigation/stack';
import {NewsArticle} from './news';

/**
 * Root Stack Navigator 파라미터
 */
export type RootStackParamList = {
  Main: undefined;
  NewsDetail: {article: NewsArticle};
  Settings: undefined;
};

/**
 * Bottom Tab Navigator 파라미터
 */
export type MainTabParamList = {
  Home: undefined;
  Bookmarks: undefined;
  Export: undefined;
};

/**
 * Root Stack Screen Props
 */
export type RootStackScreenProps<T extends keyof RootStackParamList> =
  StackScreenProps<RootStackParamList, T>;

/**
 * Main Tab Screen Props
 */
export type MainTabScreenProps<T extends keyof MainTabParamList> =
  CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, T>,
    RootStackScreenProps<keyof RootStackParamList>
  >;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
