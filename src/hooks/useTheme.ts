import { useEffect, useState, useCallback } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { lightColors, darkColors } from '@/theme';
import type { ColorScheme } from '@/theme';

type ThemeMode = 'light' | 'dark' | 'system';

const THEME_KEY = '@app_theme';

// 主题管理 Hook
export function useAppTheme() {
  const systemScheme = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>('system');
  const [loaded, setLoaded] = useState(false);

  // 从 AsyncStorage 读取用户的主题偏好
  useEffect(() => {
    AsyncStorage.getItem(THEME_KEY).then((stored) => {
      if (stored === 'light' || stored === 'dark' || stored === 'system') {
        setMode(stored);
      }
      setLoaded(true);
    });
  }, []);

  // 实际使用的颜色方案
  const resolvedScheme: 'light' | 'dark' =
    mode === 'system'
      ? systemScheme ?? 'light'
      : mode;

  // 当前颜色令牌
  const colors: ColorScheme =
    resolvedScheme === 'dark' ? darkColors : lightColors;

  // 切换主题并持久化
  const setThemeMode = useCallback(async (newMode: ThemeMode) => {
    setMode(newMode);
    await AsyncStorage.setItem(THEME_KEY, newMode);
  }, []);

  return {
    mode,
    resolvedScheme,
    colors,
    setThemeMode,
    loaded,
    isDark: resolvedScheme === 'dark',
  };
}
