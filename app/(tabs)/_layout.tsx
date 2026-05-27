import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/ThemeContext';

// Tab 图标映射
const TAB_ICONS: Record<string, { focused: keyof typeof Ionicons.glyphMap; default: keyof typeof Ionicons.glyphMap }> = {
  index: { focused: 'timer', default: 'timer-outline' },
  categories: { focused: 'albums', default: 'albums-outline' },
  settings: { focused: 'settings', default: 'settings-outline' },
};

export default function TabLayout() {
  const { colors } = useTheme();

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
        },
        tabBarIcon: ({ focused, color, size }) => {
          const iconSet = TAB_ICONS[route.name];
          if (!iconSet) return null;
          return (
            <Ionicons
              name={focused ? iconSet.focused : iconSet.default}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: '倒计时',
          tabBarLabel: '倒计时',
        }}
      />
      <Tabs.Screen
        name="categories"
        options={{
          title: '分类',
          tabBarLabel: '分类',
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: '设置',
          tabBarLabel: '设置',
        }}
      />
    </Tabs>
  );
}
