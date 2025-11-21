import {
  MD3LightTheme as DefaultLightTheme,
  MD3DarkTheme as DefaultDarkTheme,
  MD3Theme,
} from 'react-native-paper';

export const lightTheme: MD3Theme = {
  ...DefaultLightTheme,
  colors: {
    ...DefaultLightTheme.colors,
    primary: '#667eea',
    primaryContainer: '#e3f2fd',
    secondary: '#764ba2',
    secondaryContainer: '#f3e5f5',
    tertiary: '#26c6da',
    error: '#ef5350',
    background: '#f5f5f7',
    surface: '#ffffff',
    surfaceVariant: '#f8fafc',
    outline: '#e0e0e0',
    onPrimary: '#ffffff',
    onSecondary: '#ffffff',
    onBackground: '#1c1c1e',
    onSurface: '#1c1c1e',
  },
  roundness: 12,
};

export const darkTheme: MD3Theme = {
  ...DefaultDarkTheme,
  colors: {
    ...DefaultDarkTheme.colors,
    primary: '#8b9ff8',
    primaryContainer: '#4a5a8a',
    secondary: '#9d7cc2',
    secondaryContainer: '#5a3f76',
    tertiary: '#4dd0e1',
    error: '#ef5350',
    background: '#121212',
    surface: '#1e1e1e',
    surfaceVariant: '#2c2c2c',
    outline: '#3c3c3c',
    onPrimary: '#ffffff',
    onSecondary: '#ffffff',
    onBackground: '#e1e1e1',
    onSurface: '#e1e1e1',
  },
  roundness: 12,
};

// 기본 테마 (호환성 유지)
export const theme = lightTheme;
