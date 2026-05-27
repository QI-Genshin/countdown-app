import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { Category } from '@/types';

interface CategoryChipProps {
  category: Category;
  compact?: boolean;
}

// 分类小标签（用于倒计时卡片等场景）
export function CategoryChip({ category, compact = false }: CategoryChipProps) {
  return (
    <View
      style={[
        styles.chip,
        { backgroundColor: category.color + '18' },
        compact && styles.chipCompact,
      ]}
    >
      <Ionicons
        name={category.icon as any}
        size={compact ? 10 : 12}
        color={category.color}
      />
      <Text
        style={[
          styles.text,
          { color: category.color },
          compact && styles.textCompact,
        ]}
        numberOfLines={1}
      >
        {category.name}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  chipCompact: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
  textCompact: {
    fontSize: 10,
  },
});
