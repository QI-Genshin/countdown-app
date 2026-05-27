import React, { memo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { TimeDisplay } from './TimeDisplay';
import { ProgressBar } from './ProgressBar';
import { TagBadge } from '@/components/tag/TagBadge';
import { useTimeRemaining } from '@/hooks/useTimer';
import { formatDateCN } from '@/utils/dateFormat';
import { getDayDiff } from '@/utils/countdownCalculator';
import type { Countdown, Tag } from '@/types';

interface CountdownCardProps {
  item: Countdown;
  categoryName?: string;
  tags?: Tag[];
  onToggleFavorite: (id: string) => void;
  onLongPress?: (id: string) => void;
}

// 倒计时卡片（memo 优化避免不必要的重渲染）
export const CountdownCard = memo(function CountdownCard({
  item,
  categoryName,
  tags,
  onToggleFavorite,
  onLongPress,
}: CountdownCardProps) {
  const router = useRouter();
  const { isExpired, progressRatio } = useTimeRemaining(item.targetDate);
  const dayDiff = getDayDiff(item.targetDate);

  // 天数描述文本
  const dayLabel = dayDiff === 0
    ? '今天'
    : dayDiff > 0
      ? `还有 ${dayDiff} 天`
      : `已过 ${Math.abs(dayDiff)} 天`;

  return (
    <TouchableOpacity
      style={[styles.card, isExpired && styles.cardExpired]}
      activeOpacity={0.7}
      onPress={() => router.push(`/countdown/${item.id}`)}
      onLongPress={() => onLongPress?.(item.id)}
    >
      {/* 左侧颜色条 */}
      <View style={[styles.colorBar, { backgroundColor: item.color }]} />

      {/* 主体内容 */}
      <View style={styles.body}>
        {/* 第一行：标题 + 收藏按钮 */}
        <View style={styles.topRow}>
          <View style={styles.titleRow}>
            {/* 图标 */}
            <Ionicons
              name={item.icon as any}
              size={18}
              color={isExpired ? '#94A3B8' : item.color}
            />
            <Text
              style={[styles.title, isExpired && styles.titleExpired]}
              numberOfLines={1}
            >
              {item.title}
            </Text>
          </View>

          {/* 收藏星标 */}
          <TouchableOpacity
            onPress={() => onToggleFavorite(item.id)}
            hitSlop={8}
            style={styles.favBtn}
          >
            <Ionicons
              name={item.isFavorite ? 'star' : 'star-outline'}
              size={20}
              color={item.isFavorite ? '#F59E0B' : '#CBD5E1'}
            />
          </TouchableOpacity>
        </View>

        {/* 第二行：时间展示 */}
        <TimeDisplay targetDate={item.targetDate} compact />

        {/* 底部信息行 */}
        <View style={styles.bottomRow}>
          <View style={styles.metaRow}>
            {/* 天数标签 */}
            <Text
              style={[
                styles.dayLabel,
                { color: isExpired ? '#EF4444' : item.color },
              ]}
            >
              {dayLabel}
            </Text>

            {/* 分类标签 */}
            {categoryName && (
              <View style={styles.categoryTag}>
                <Text style={styles.categoryText}>{categoryName}</Text>
              </View>
            )}

            {/* 重复标记 */}
            {item.repeatType !== 'none' && (
              <Ionicons name="repeat" size={14} color="#94A3B8" />
            )}
          </View>

          {/* 目标日期 */}
          <Text style={styles.dateText}>
            {formatDateCN(item.targetDate)}
          </Text>
        </View>

        {/* 标签 */}
        {tags && tags.length > 0 && (
          <View style={styles.tagRow}>
            {tags.map((tag) => (
              <TagBadge key={tag.id} tag={tag} />
            ))}
          </View>
        )}

        {/* 进度条 */}
        <View style={styles.progressRow}>
          <ProgressBar
            progress={progressRatio}
            color={isExpired ? '#EF4444' : item.color}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    overflow: 'hidden',
    // 阴影
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardExpired: {
    opacity: 0.7,
  },
  colorBar: {
    width: 4,
  },
  body: {
    flex: 1,
    padding: 16,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
    flex: 1,
  },
  titleExpired: {
    color: '#94A3B8',
  },
  favBtn: {
    padding: 4,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dayLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  categoryTag: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  categoryText: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '500',
  },
  dateText: {
    fontSize: 12,
    color: '#94A3B8',
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  progressRow: {
    marginTop: 10,
  },
});
