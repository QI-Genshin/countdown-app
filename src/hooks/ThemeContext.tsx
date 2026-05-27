import React, { createContext, useContext } from 'react';
import { useAppTheme } from './useTheme';
import type { ColorScheme } from '@/theme';

interface ThemeContextValue {
  mode: 'light' | 'dark' | 'system';
  resolvedScheme: 'light' | 'dark';
  colors: ColorScheme;
  setThemeMode: (mode: 'light' | 'dark' | 'system') => void;
  loaded: boolean;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

// 主题 Provider，包裹整个应用
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useAppTheme();
  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}

// 获取当前主题
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme 必须在 ThemeProvider 内部使用');
  }
  return ctx;
}
