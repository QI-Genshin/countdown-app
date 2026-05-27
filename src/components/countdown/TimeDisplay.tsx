import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTimeRemaining } from '@/hooks/useTimer';

interface TimeDisplayProps {
  targetDate: number;
  compact?: boolean;     // 紧凑模式（用于卡片）
}

// 四段式时间展示：DD : HH : MM : SS
export function TimeDisplay({ targetDate, compact = false }: TimeDisplayProps) {
  const { days, hours, minutes, seconds, isExpired } =
    useTimeRemaining(targetDate);

  return (
    <View style={styles.container}>
      {isExpired && !compact && (
        <Text style={styles.expiredLabel}>已过期</Text>
      )}
      <View style={styles.segments}>
        {/* 天 */}
        <Segment
          value={days}
          label="天"
          compact={compact}
          expired={isExpired}
        />
        <Separator compact={compact} expired={isExpired} />
        {/* 时 */}
        <Segment
          value={hours}
          label="时"
          compact={compact}
          expired={isExpired}
        />
        <Separator compact={compact} expired={isExpired} />
        {/* 分 */}
        <Segment
          value={minutes}
          label="分"
          compact={compact}
          expired={isExpired}
        />
        {!compact && (
          <>
            <Separator compact={compact} expired={isExpired} />
            {/* 秒（仅完整模式） */}
            <Segment
              value={seconds}
              label="秒"
              compact={compact}
              expired={isExpired}
            />
          </>
        )}
      </View>
    </View>
  );
}

// 单个数字段
function Segment({
  value,
  label,
  compact,
  expired,
}: {
  value: number;
  label: string;
  compact: boolean;
  expired: boolean;
}) {
  const numStr = String(value).padStart(2, '0');
  return (
    <View style={styles.segment}>
      <Text
        style={[
          compact ? styles.numCompact : styles.numFull,
          expired && styles.numExpired,
        ]}
      >
        {numStr}
      </Text>
      <Text style={[styles.label, expired && styles.labelExpired]}>
        {label}
      </Text>
    </View>
  );
}

// 冒号分隔符
function Separator({
  compact,
  expired,
}: {
  compact: boolean;
  expired: boolean;
}) {
  return (
    <Text
      style={[
        compact ? styles.sepCompact : styles.sepFull,
        expired && styles.sepExpired,
      ]}
    >
      :
    </Text>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  expiredLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#EF4444',
    marginBottom: 8,
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: 'hidden',
  },
  segments: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  segment: {
    alignItems: 'center',
    minWidth: 44,
  },
  numFull: {
    fontSize: 36,
    fontWeight: '700',
    color: '#0F172A',
    fontVariant: ['tabular-nums'],
  },
  numCompact: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
    fontVariant: ['tabular-nums'],
  },
  numExpired: {
    color: '#94A3B8',
  },
  label: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
  labelExpired: {
    color: '#CBD5E1',
  },
  sepFull: {
    fontSize: 32,
    fontWeight: '300',
    color: '#CBD5E1',
    marginBottom: 18,
    marginHorizontal: 2,
  },
  sepCompact: {
    fontSize: 20,
    fontWeight: '300',
    color: '#CBD5E1',
    marginBottom: 12,
    marginHorizontal: 1,
  },
  sepExpired: {
    color: '#E2E8F0',
  },
});
