import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ScreenHeader } from '@/components/common/ScreenHeader';
import { TimeDisplay } from '@/components/countdown/TimeDisplay';
import { ProgressBar } from '@/components/countdown/ProgressBar';
import { CountdownForm } from '@/components/countdown/CountdownForm';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { Modal } from '@/components/common/Modal';
import { TextInput } from '@/components/common/TextInput';
import { Button } from '@/components/common/Button';
import { TagBadge } from '@/components/tag/TagBadge';
import { useTheme } from '@/hooks/ThemeContext';
import { useCountdowns } from '@/hooks/useCountdowns';
import { useCategories } from '@/hooks/useCategories';
import { useTags } from '@/hooks/useTags';
import { setTagsForCountdown } from '@/db/tags';
import { formatDateCN, formatDateTime } from '@/utils/dateFormat';
import { getDayDiff } from '@/utils/countdownCalculator';
import { REPEAT_OPTIONS } from '@/constants';
import type { CountdownInput } from '@/types';

// 倒计时详情页 / 编辑模式
export default function CountdownDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { getById, update, remove, toggleFavorite } = useCountdowns();
  const { categories, add: addCategory } = useCategories();

  const item = getById(id);
  const { tags: allTags, countdownTags, loadForCountdown, createTag } = useTags(id);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  // 内联新建分类
  const [showNewCat, setShowNewCat] = useState(false);
  const [catName, setCatName] = useState('');

  // 进入编辑模式时，加载该倒计时的已有标签
  useEffect(() => {
    if (isEditing && id) {
      loadForCountdown(id);
    }
  }, [isEditing, id, loadForCountdown]);

  // 加载完成后同步 selectedTagIds
  useEffect(() => {
    if (isEditing && countdownTags.length >= 0) {
      setSelectedTagIds(countdownTags.map((t) => t.id));
    }
  }, [countdownTags, isEditing]);

  if (!item) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <ScreenHeader title="倒计时详情" onBack={() => router.back()} />
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>倒计时不存在或已被删除</Text>
          <Button title="返回首页" onPress={() => router.replace('/')} />
        </View>
      </View>
    );
  }

  const dayDiff = getDayDiff(item.targetDate);
  const { isExpired, progressRatio } = (() => {
    const diff = item.targetDate - Date.now();
    const expired = diff <= 0;
    const days = Math.abs(Math.floor(diff / 86400000));
    return {
      isExpired: expired,
      progressRatio: expired ? 1 : Math.min(days / 30, 1),
    };
  })();
  const categoryName =
    categories.find((c) => c.id === item.categoryId)?.name ?? '未分类';
  const repeatLabel =
    REPEAT_OPTIONS.find((r) => r.value === item.repeatType)?.label ?? '不重复';

  // 删除处理
  const handleDelete = async () => {
    await remove(item.id);
    router.replace('/');
  };

  // 编辑保存
  const handleUpdate = async (input: CountdownInput) => {
    await update(item.id, input);
    await setTagsForCountdown(item.id, selectedTagIds);
    setIsEditing(false);
  };

  // 标签切换
  const handleToggleTag = (tagId: string) => {
    setSelectedTagIds((prev) =>
      prev.includes(tagId)
        ? prev.filter((id) => id !== tagId)
        : [...prev, tagId],
    );
  };

  // ── 编辑模式 ──
  if (isEditing) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <ScreenHeader
          title="编辑倒计时"
          onBack={() => setIsEditing(false)}
        />
        <CountdownForm
          initialValues={item}
          categories={categories}
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
          onCreateCategory={() => setShowNewCat(true)}
          allTags={allTags}
          selectedTagIds={selectedTagIds}
          onToggleTag={handleToggleTag}
          onCreateTag={createTag}
        />
        {/* 新建分类弹窗 */}
        <Modal
          visible={showNewCat}
          title="新建分类"
          onClose={() => setShowNewCat(false)}
        >
          <TextInput
            label="名称"
            placeholder="输入分类名称..."
            value={catName}
            onChangeText={setCatName}
            maxLength={20}
          />
          <View style={{ marginTop: 16 }}>
            <Button
              title="创建"
              variant="primary"
              onPress={async () => {
                if (!catName.trim()) return;
                await addCategory({ name: catName.trim(), color: '#6366F1', icon: 'timer-outline' });
                setShowNewCat(false);
                setCatName('');
              }}
            />
          </View>
        </Modal>
      </View>
    );
  }

  // ── 详情模式 ──
  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingTop: insets.top, paddingBottom: 40 }}
    >
      <ScreenHeader
        title=""
        onBack={() => router.back()}
        rightAction={
          <TouchableOpacity onPress={() => setIsEditing(true)}>
            <Text style={styles.editBtn}>编辑</Text>
          </TouchableOpacity>
        }
      />

      {/* 头部大卡片 */}
      <View style={[styles.heroCard, { backgroundColor: item.color + '15' }]}>
        {/* 图标 + 标题 */}
        <View style={styles.heroTop}>
          <View style={[styles.heroIcon, { backgroundColor: item.color + '30' }]}>
            <Ionicons name={item.icon as any} size={36} color={item.color} />
          </View>
          <View style={styles.heroInfo}>
            <Text style={[styles.heroTitle, { color: colors.text }]}>
              {item.title}
            </Text>
            <View style={styles.heroMeta}>
              <View style={[styles.tag, { backgroundColor: item.color + '20' }]}>
                <Text style={[styles.tagText, { color: item.color }]}>
                  {categoryName}
                </Text>
              </View>
              {item.repeatType !== 'none' && (
                <View style={[styles.tag, { backgroundColor: '#F1F5F9' }]}>
                  <Ionicons name="repeat" size={12} color="#64748B" />
                  <Text style={styles.tagTextGray}>{repeatLabel}</Text>
                </View>
              )}
            </View>
          </View>
        </View>

        {/* 时间展示 */}
        <TimeDisplay targetDate={item.targetDate} />

        {/* 进度条 */}
        <ProgressBar
          progress={progressRatio}
          color={isExpired ? '#EF4444' : item.color}
          height={6}
        />
        <View style={styles.progressMeta}>
          <Text style={styles.progressText}>
            {isExpired
              ? `已过 ${Math.abs(dayDiff)} 天`
              : `还有 ${dayDiff} 天`}
          </Text>
          <Text style={styles.progressText}>
            {Math.round(progressRatio * 100)}%
          </Text>
        </View>
      </View>

      {/* 信息区 */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textTertiary }]}>
          目标日期
        </Text>
        <Text style={[styles.sectionValue, { color: colors.text }]}>
          {formatDateCN(item.targetDate)}{' '}
          {new Date(item.targetDate).toLocaleTimeString('zh-CN', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Text>
      </View>

      {item.notes ? (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textTertiary }]}>
            备注
          </Text>
          <Text style={[styles.sectionValue, { color: colors.text }]}>
            {item.notes}
          </Text>
        </View>
      ) : null}

      {countdownTags.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textTertiary }]}>
            标签
          </Text>
          <View style={styles.tagRow}>
            {countdownTags.map((tag) => (
              <TagBadge key={tag.id} tag={tag} />
            ))}
          </View>
        </View>
      )}

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textTertiary }]}>
          创建时间
        </Text>
        <Text style={[styles.sectionValue, { color: colors.textSecondary }]}>
          {formatDateTime(item.createdAt)}
        </Text>
      </View>

      {/* 操作按钮 */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={[
            styles.actionBtn,
            {
              backgroundColor: item.isFavorite ? '#FEF3C7' : colors.surface,
              borderColor: item.isFavorite ? '#F59E0B' : colors.border,
            },
          ]}
          onPress={() => toggleFavorite(item.id)}
        >
          <Ionicons
            name={item.isFavorite ? 'star' : 'star-outline'}
            size={20}
            color={item.isFavorite ? '#F59E0B' : colors.textSecondary}
          />
          <Text
            style={[
              styles.actionText,
              {
                color: item.isFavorite ? '#F59E0B' : colors.textSecondary,
              },
            ]}
          >
            {item.isFavorite ? '已收藏' : '收藏'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.actionBtn,
            { backgroundColor: '#FEF2F2', borderColor: '#FEE2E2' },
          ]}
          onPress={() => setShowDeleteConfirm(true)}
        >
          <Ionicons name="trash-outline" size={20} color="#EF4444" />
          <Text style={[styles.actionText, { color: '#EF4444' }]}>删除</Text>
        </TouchableOpacity>
      </View>

      {/* 删除确认 */}
      <ConfirmDialog
        visible={showDeleteConfirm}
        title="删除倒计时"
        message={`确定要删除「${item.title}」吗？此操作不可撤销。`}
        confirmText="删除"
        danger
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteConfirm(false)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: 32,
  },
  notFoundText: {
    fontSize: 15,
    color: '#64748B',
    marginBottom: 8,
  },
  editBtn: {
    fontSize: 15,
    color: '#6366F1',
    fontWeight: '600',
  },
  heroCard: {
    margin: 16,
    padding: 20,
    borderRadius: 20,
    gap: 20,
  },
  heroTop: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
  },
  heroIcon: {
    width: 64,
    height: 64,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroInfo: {
    flex: 1,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 6,
  },
  heroMeta: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
  },
  tagTextGray: {
    fontSize: 12,
    fontWeight: '500',
    color: '#64748B',
  },
  progressMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -10,
  },
  progressText: {
    fontSize: 12,
    color: '#94A3B8',
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  section: {
    marginHorizontal: 20,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 4,
  },
  sectionValue: {
    fontSize: 16,
    lineHeight: 24,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginHorizontal: 20,
    marginTop: 32,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  actionText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
