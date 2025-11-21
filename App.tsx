import React, {useState, useEffect} from 'react';
import {StatusBar, useColorScheme} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {Provider as PaperProvider} from 'react-native-paper';
import {Provider as ReduxProvider} from 'react-redux';
import {GestureHandlerRootView} from 'react-native-gesture-handler';

import {store} from './src/store';
import {RootNavigator} from './src/navigation/RootNavigator';
import {lightTheme, darkTheme} from './src/theme';
import {getDisplayConfig} from './src/utils/storage';

function App(): React.JSX.Element {
  const systemColorScheme = useColorScheme();
  const [theme, setTheme] = useState(lightTheme);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const displayConfig = await getDisplayConfig();
        const {theme: themeMode} = displayConfig;

        let useDark = false;
        if (themeMode === 'dark') {
          useDark = true;
        } else if (themeMode === 'auto') {
          useDark = systemColorScheme === 'dark';
        }

        setIsDarkMode(useDark);
        setTheme(useDark ? darkTheme : lightTheme);
      } catch (error) {
        console.error('[App] Failed to load theme:', error);
        setTheme(lightTheme);
      }
    };

    loadTheme();
  }, [systemColorScheme]);

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <ReduxProvider store={store}>
        <PaperProvider theme={theme}>
          <SafeAreaProvider>
            <StatusBar
              barStyle={isDarkMode ? 'light-content' : 'dark-content'}
              backgroundColor={theme.colors.primary}
            />
            <RootNavigator />
          </SafeAreaProvider>
        </PaperProvider>
      </ReduxProvider>
    </GestureHandlerRootView>
  );
}

export default App;
