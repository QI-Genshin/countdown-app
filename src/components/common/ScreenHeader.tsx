import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface ScreenHeaderProps {
  title: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}

// 统一页面标题栏
export function ScreenHeader({ title, onBack, rightAction }: ScreenHeaderProps) {
  return (
    <View style={styles.container}>
      {/* 左侧：返回按钮 */}
      <View style={styles.left}>
        {onBack && (
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <Text style={styles.backText}>← 返回</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* 中间：标题 */}
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>

      {/* 右侧：操作按钮 */}
      <View style={styles.right}>{rightAction}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  left: {
    flex: 1,
    alignItems: 'flex-start',
  },
  right: {
    flex: 1,
    alignItems: 'flex-end',
  },
  title: {
    flex: 2,
    fontSize: 17,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'center',
  },
  backBtn: {
    paddingVertical: 4,
    paddingRight: 8,
  },
  backText: {
    fontSize: 15,
    color: '#6366F1',
    fontWeight: '500',
  },
});
