import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks/ThemeContext';
import { APP_NAME } from '@/constants';

// 设置页（Phase 8 实现完整功能）
export default function SettingsScreen() {
  const { colors, isDark, resolvedScheme } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.surface }]}
      contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom + 32 }}
    >
      {/* 顶部标题栏 */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.text }]}>设置</Text>
      </View>

      {/* 占位设置项（Phase 8 替换为完整设置列表） */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textTertiary }]}>
          外观
        </Text>
        <View style={[styles.row, { backgroundColor: colors.background, borderColor: colors.border }]}>
          <Text style={[styles.rowLabel, { color: colors.text }]}>当前主题</Text>
          <Text style={[styles.rowValue, { color: colors.textSecondary }]}>
            {resolvedScheme === 'dark' ? '深色' : '浅色'}
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textTertiary }]}>
          关于
        </Text>
        <View style={[styles.row, { backgroundColor: colors.background, borderColor: colors.border }]}>
          <Text style={[styles.rowLabel, { color: colors.text }]}>版本</Text>
          <Text style={[styles.rowValue, { color: colors.textSecondary }]}>1.0.0</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 2,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 8,
    marginLeft: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  rowLabel: {
    fontSize: 15,
  },
  rowValue: {
    fontSize: 15,
  },
});
