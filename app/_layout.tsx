import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from '@/hooks/ThemeContext';
import { TimerProvider } from '@/hooks/useTimer';
import { useDatabase } from '@/hooks/useDatabase';
import { useCountdownStore } from '@/store/countdownStore';
import { useCategoryStore } from '@/store/categoryStore';
import { LoadingView } from '@/components/common/LoadingView';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import '../global.css';

// 应用启动时加载所有数据
function DataInitializer({ children }: { children: React.ReactNode }) {
  const loadCountdowns = useCountdownStore((s) => s.loadAll);
  const loadCategories = useCategoryStore((s) => s.loadAll);

  useEffect(() => {
    loadCountdowns();
    loadCategories();
  }, [loadCountdowns, loadCategories]);

  return <>{children}</>;
}

// 内部布局：主题加载完成后才能使用 useTheme
function InnerLayout() {
  const { isDark } = useTheme();

  return (
    <TimerProvider>
      <DataInitializer>
        <StatusBar style={isDark ? 'light' : 'dark'} />
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="countdown/new"
            options={{
              presentation: 'modal',
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen name="countdown/[id]" options={{ headerShown: false }} />
          <Stack.Screen name="category/[id]" options={{ headerShown: false }} />
        </Stack>
      </DataInitializer>
    </TimerProvider>
  );
}

// 根布局
export default function RootLayout() {
  const { isReady, error } = useDatabase();

  if (!isReady) {
    return (
      <SafeAreaProvider>
        <LoadingView message={error ? '数据库初始化失败...' : '正在准备...'} />
      </SafeAreaProvider>
    );
  }

  return (
    <ErrorBoundary>
      <SafeAreaProvider>
        <ThemeProvider>
          <InnerLayout />
        </ThemeProvider>
      </SafeAreaProvider>
    </ErrorBoundary>
  );
}
