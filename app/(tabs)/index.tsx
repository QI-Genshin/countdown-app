import React, { useCallback, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/ThemeContext';
import { useCountdowns } from '@/hooks/useCountdowns';
import { useCategories } from '@/hooks/useCategories';
import { useFilterStore } from '@/store/filterStore';
import { CountdownList } from '@/components/countdown/CountdownList';
import { getAllCountdownTags } from '@/db/tags';
import { APP_NAME } from '@/constants';
import type { Tag } from '@/types';

// 首页 - 倒计时列表
export default function HomeScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const {
    countdowns,
    isLoading,
    loadAll,
    toggleFavorite,
    archive,
  } = useCountdowns();
  const { categories } = useCategories();
  const { selectedCategoryId, setCategory, sortBy, sortOrder, setSorting } =
    useFilterStore();
  const [tagMap, setTagMap] = useState<Record<string, Tag[]>>({});

  // 每次页面获得焦点时刷新数据
  useFocusEffect(
    useCallback(() => {
      loadAll();
      getAllCountdownTags().then(setTagMap);
    }, [loadAll]),
  );

  // 根据分类 ID 获取名称
  const getCategoryName = useCallback(
    (id: string) => categories.find((c) => c.id === id)?.name,
    [categories],
  );

  // 切换排序
  const toggleSort = () => {
    if (sortBy === 'targetDate') {
      setSorting('title', 'asc');
    } else if (sortBy === 'title') {
      setSorting('createdAt', 'desc');
    } else {
      setSorting('targetDate', 'asc');
    }
  };

  const sortLabel =
    sortBy === 'targetDate' ? '按日期' : sortBy === 'title' ? '按标题' : '按创建';

  return (
    <View style={[styles.container, { paddingTop: insets.top, backgroundColor: colors.background }]}>
      {/* 顶部标题栏 */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <View style={styles.headerTop}>
          <View>
            <Text style={[styles.appTitle, { color: colors.text }]}>
              {APP_NAME}
            </Text>
            <Text style={[styles.subtitle, { color: colors.textTertiary }]}>
              珍惜每一天
            </Text>
          </View>
          {/* 新建按钮 */}
          <TouchableOpacity
            style={[styles.addBtn, { backgroundColor: colors.primary }]}
            onPress={() => router.push('/countdown/new')}
          >
            <Ionicons name="add" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* 筛选/排序栏 */}
        {countdowns.length > 0 && (
          <View style={styles.filterRow}>
            {/* 分类筛选 */}
            <TouchableOpacity
              style={styles.filterChip}
              onPress={() =>
                setCategory(selectedCategoryId === null ? '' : null)
              }
            >
              <Text style={styles.filterText}>
                {selectedCategoryId === null
                  ? '全部分类'
                  : getCategoryName(selectedCategoryId) ?? '未分类'}
              </Text>
              <Ionicons name="chevron-down" size={14} color="#64748B" />
            </TouchableOpacity>

            {/* 排序切换 */}
            <TouchableOpacity style={styles.filterChip} onPress={toggleSort}>
              <Ionicons
                name={sortOrder === 'asc' ? 'arrow-up' : 'arrow-down'}
                size={14}
                color="#64748B"
              />
              <Text style={styles.filterText}>{sortLabel}</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* 倒计时列表 */}
      <CountdownList
        countdowns={countdowns}
        isLoading={isLoading}
        onRefresh={() => {
          loadAll();
          getAllCountdownTags().then(setTagMap);
        }}
        onToggleFavorite={toggleFavorite}
        onLongPress={(id) => archive(id)}
        getCategoryName={getCategoryName}
        tagMap={tagMap}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 14,
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
  },
  filterText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
});
