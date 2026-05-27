import React from 'react';
import { View, StyleSheet, type ViewProps } from 'react-native';
import { useTheme } from '@/hooks/ThemeContext';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  padding?: number;
}

// 通用卡片容器（支持暗色模式）
export function Card({ children, padding = 16, style, ...rest }: CardProps) {
  const { colors, isDark } = useTheme();

  return (
    <View
      style={[
        s.card,
        {
          backgroundColor: colors.card,
          padding,
          shadowOpacity: isDark ? 0.2 : 0.08,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

const s = StyleSheet.create({
  card: {
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 3,
  },
});
