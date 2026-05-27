import React, { useMemo, useState, useCallback } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams, useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ScreenHeader } from '@/components/common/ScreenHeader';
import { CountdownList } from '@/components/countdown/CountdownList';
import { EmptyState } from '@/components/common/EmptyState';
import { Button } from '@/components/common/Button';
import { useTheme } from '@/hooks/ThemeContext';
import { useCountdowns } from '@/hooks/useCountdowns';
import { useCategories } from '@/hooks/useCategories';
import { getAllCountdownTags } from '@/db/tags';
import type { Tag } from '@/types';

// 分类详情页 - 展示该分类下的所有倒计时
export default function CategoryDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const { allCountdowns, isLoading, loadAll, toggleFavorite } = useCountdowns();
  const { categories } = useCategories();
  const [tagMap, setTagMap] = useState<Record<string, Tag[]>>({});

  useFocusEffect(
    useCallback(() => {
      getAllCountdownTags().then(setTagMap);
    }, []),
  );

  const category = categories.find((c) => c.id === id);

  // 该分类下的倒计时
  const filteredList = useMemo(
    () =>
      allCountdowns
        .filter((c) => c.categoryId === id)
        .sort((a, b) => a.targetDate - b.targetDate),
    [allCountdowns, id],
  );

  const getCategoryName = () => categories.find((c) => c.id === id)?.name;

  if (!category) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <ScreenHeader title="分类详情" onBack={() => router.back()} />
        <EmptyState
          icon="📂"
          title="分类不存在"
          description="该分类可能已被删除"
          action={<Button title="返回" variant="secondary" onPress={() => router.back()} />}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top, backgroundColor: colors.background }]}>
      {/* 顶部 */}
      <View style={[styles.hero, { backgroundColor: category.color + '12' }]}>
        <ScreenHeader
          title=""
          onBack={() => router.back()}
        />
        <View style={styles.heroContent}>
          <View style={[styles.heroIcon, { backgroundColor: category.color + '25' }]}>
            <Ionicons name={category.icon as any} size={32} color={category.color} />
          </View>
          <Text style={[styles.heroTitle, { color: colors.text }]}>
            {category.name}
          </Text>
          <Text style={[styles.heroCount, { color: category.color }]}>
            {filteredList.length} 个倒计时
          </Text>
        </View>
      </View>

      {/* 倒计时列表 */}
      {filteredList.length === 0 ? (
        <EmptyState
          icon="⏳"
          title="该分类下暂无倒计时"
          description="新建倒计时时选择此分类即可"
        />
      ) : (
        <CountdownList
          countdowns={filteredList}
          isLoading={isLoading}
          onRefresh={() => {
            loadAll();
            getAllCountdownTags().then(setTagMap);
          }}
          onToggleFavorite={toggleFavorite}
          getCategoryName={getCategoryName}
          tagMap={tagMap}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  hero: {
    paddingBottom: 20,
  },
  heroContent: {
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 8,
  },
  heroIcon: {
    width: 64,
    height: 64,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 4,
  },
  heroCount: {
    fontSize: 14,
    fontWeight: '600',
  },
});
