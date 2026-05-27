import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import type { Category } from '@/types';

interface CategoryCardProps {
  category: Category;
  count: number;  // 该分类下的倒计时数量
}

// 分类卡片（网格展示用）
export const CategoryCard = memo(function CategoryCard({
  category,
  count,
}: CategoryCardProps) {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onPress={() => router.push(`/category/${category.id}`)}
    >
      {/* 图标 */}
      <View style={[styles.iconBox, { backgroundColor: category.color + '20' }]}>
        <Ionicons name={category.icon as any} size={28} color={category.color} />
      </View>

      {/* 名称 */}
      <Text style={styles.name} numberOfLines={1}>
        {category.name}
      </Text>

      {/* 数量徽标 */}
      <View style={[styles.badge, { backgroundColor: category.color + '15' }]}>
        <Text style={[styles.badgeText, { color: category.color }]}>
          {count}
        </Text>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    width: '47%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'center',
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 3,
    borderRadius: 10,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
