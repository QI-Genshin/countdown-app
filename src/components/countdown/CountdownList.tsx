import React, { useCallback } from 'react';
import { FlatList, RefreshControl, StyleSheet } from 'react-native';
import { CountdownCard } from './CountdownCard';
import { EmptyState } from '@/components/common/EmptyState';
import type { Countdown, Tag } from '@/types';

interface CountdownListProps {
  countdowns: Countdown[];
  isLoading: boolean;
  onRefresh: () => void;
  onToggleFavorite: (id: string) => void;
  onLongPress?: (id: string) => void;
  getCategoryName: (id: string) => string | undefined;
  tagMap?: Record<string, Tag[]>;
  ListHeaderComponent?: React.ReactElement;
}

// 倒计时列表容器（封装 FlatList + 下拉刷新 + 空状态）
export function CountdownList({
  countdowns,
  isLoading,
  onRefresh,
  onToggleFavorite,
  onLongPress,
  getCategoryName,
  tagMap,
  ListHeaderComponent,
}: CountdownListProps) {
  const renderItem = useCallback(
    ({ item }: { item: Countdown }) => (
      <CountdownCard
        item={item}
        categoryName={getCategoryName(item.categoryId)}
        tags={tagMap?.[item.id]}
        onToggleFavorite={onToggleFavorite}
        onLongPress={onLongPress}
      />
    ),
    [getCategoryName, tagMap, onToggleFavorite, onLongPress],
  );

  const keyExtractor = useCallback((item: Countdown) => item.id, []);

  return (
    <FlatList
      data={countdowns}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      contentContainerStyle={
        countdowns.length === 0 ? styles.emptyContainer : styles.list
      }
      refreshControl={
        <RefreshControl
          refreshing={isLoading}
          onRefresh={onRefresh}
          tintColor="#6366F1"
          colors={['#6366F1']}
        />
      }
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={
        !isLoading ? (
          <EmptyState
            icon="⏳"
            title="还没有倒计时"
            description="点击右上角 + 创建第一个倒数日"
          />
        ) : null
      }
      showsVerticalScrollIndicator={false}
      removeClippedSubviews
      maxToRenderPerBatch={10}
      windowSize={5}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingVertical: 8,
    paddingBottom: 32,
  },
  emptyContainer: {
    flex: 1,
  },
});
