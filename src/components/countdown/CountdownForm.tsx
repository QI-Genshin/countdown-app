import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Platform,
  StyleSheet,
} from 'react-native';
import DateTimePicker, {
  type DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { TextInput } from '@/components/common/TextInput';
import { Button } from '@/components/common/Button';
import { CategoryPicker } from '@/components/category/CategoryPicker';
import { TagBadge } from '@/components/tag/TagBadge';
import { TagPicker } from '@/components/tag/TagPicker';
import { formatDate, formatDateTime } from '@/utils/dateFormat';
import { getRandomPresetColor } from '@/utils/colorUtils';
import { presetColors } from '@/theme';
import {
  REPEAT_OPTIONS,
  ICON_OPTIONS,
  REMINDER_OPTIONS,
} from '@/constants';
import type {
  CountdownInput,
  Category,
  Tag,
  RepeatType,
  TriggerType,
} from '@/types';

interface CountdownFormProps {
  initialValues?: Partial<CountdownInput>;
  categories: Category[];
  onSubmit: (input: CountdownInput) => void;
  onCancel: () => void;
  onCreateCategory: () => void;
  // 标签相关
  allTags: Tag[];
  selectedTagIds: string[];
  onToggleTag: (tagId: string) => void;
  onCreateTag: (name: string, color?: string) => void;
}

// 倒计时表单（新建/编辑复用）
export function CountdownForm({
  initialValues,
  categories,
  onSubmit,
  onCancel,
  onCreateCategory,
  allTags,
  selectedTagIds,
  onToggleTag,
  onCreateTag,
}: CountdownFormProps) {
  // ── 表单字段状态 ──
  const [title, setTitle] = useState(initialValues?.title ?? '');
  const [targetDate, setTargetDate] = useState(
    initialValues?.targetDate ?? Date.now() + 86400000,
  );
  const [categoryId, setCategoryId] = useState(initialValues?.categoryId ?? '');
  const [color, setColor] = useState(
    initialValues?.color ?? getRandomPresetColor(),
  );
  const [icon, setIcon] = useState(initialValues?.icon ?? 'timer-outline');
  const [notes, setNotes] = useState(initialValues?.notes ?? '');
  const [repeatType, setRepeatType] = useState<RepeatType>(
    initialValues?.repeatType ?? 'none',
  );

  // ── UI 状态 ──
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [showIconList, setShowIconList] = useState(false);
  const [showTagPicker, setShowTagPicker] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // ── 日期变更处理 ──
  const onDateChange = (_: DateTimePickerEvent, date?: Date) => {
    // Android 上点击取消不会返回 date
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
      if (!date) return;
    }
    if (date) {
      const next = new Date(targetDate);
      next.setFullYear(date.getFullYear(), date.getMonth(), date.getDate());
      setTargetDate(next.getTime());
    }
    if (Platform.OS === 'ios') return; // iOS 上选择器始终可见，用户点击确定后统一处理
    setShowDatePicker(false);
    // 接着弹出时间选择器
    if (Platform.OS === 'android') {
      setTimeout(() => setShowTimePicker(true), 300);
    }
  };

  const onTimeChange = (_: DateTimePickerEvent, date?: Date) => {
    if (Platform.OS === 'android') {
      setShowTimePicker(false);
      if (!date) return;
    }
    if (date) {
      const next = new Date(targetDate);
      next.setHours(date.getHours(), date.getMinutes(), 0, 0);
      setTargetDate(next.getTime());
    }
    if (Platform.OS === 'ios') return;
    setShowTimePicker(false);
  };

  // ── 表单提交 ──
  const handleSubmit = () => {
    const newErrors: Record<string, string> = {};
    if (!title.trim()) newErrors.title = '请输入倒计时标题';
    if (!targetDate || isNaN(targetDate))
      newErrors.targetDate = '请选择目标日期';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit({
      title: title.trim(),
      targetDate,
      categoryId,
      color,
      icon,
      notes: notes.trim(),
      isFavorite: initialValues?.isFavorite ?? false,
      repeatType,
    });
  };

  // ── 获取分类名称 ──
  const categoryName =
    categoryId === ''
      ? '未分类'
      : categories.find((c) => c.id === categoryId)?.name ?? '未分类';

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {/* 标题输入 */}
      <TextInput
        label="标题"
        placeholder="例如：高考倒计时、生日..."
        value={title}
        onChangeText={(t) => {
          setTitle(t);
          if (errors.title) setErrors((e) => ({ ...e, title: '' }));
        }}
        error={errors.title}
        maxLength={50}
      />

      {/* 日期+时间选择 */}
      <View style={styles.field}>
        <Text style={styles.label}>目标日期</Text>
        <View style={styles.dateRow}>
          <TouchableOpacity
            style={styles.dateBtn}
            onPress={() => setShowDatePicker(true)}
          >
            <Ionicons name="calendar-outline" size={18} color="#6366F1" />
            <Text style={styles.dateText}>{formatDate(targetDate)}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.dateBtn}
            onPress={() => setShowTimePicker(true)}
          >
            <Ionicons name="time-outline" size={18} color="#6366F1" />
            <Text style={styles.dateText}>
              {new Date(targetDate).toLocaleTimeString('zh-CN', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Text>
          </TouchableOpacity>
        </View>
        {errors.targetDate && (
          <Text style={styles.error}>{errors.targetDate}</Text>
        )}
        {/* 日期选择器 */}
        {(showDatePicker || Platform.OS === 'ios') && (
          <DateTimePicker
            value={new Date(targetDate)}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            minimumDate={new Date()}
            onChange={onDateChange}
            style={Platform.OS === 'ios' ? styles.iosPicker : undefined}
          />
        )}
        {/* 时间选择器 */}
        {(showTimePicker || Platform.OS === 'ios') && (
          <DateTimePicker
            value={new Date(targetDate)}
            mode="time"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={onTimeChange}
            style={Platform.OS === 'ios' ? styles.iosPicker : undefined}
          />
        )}
      </View>

      {/* 分类选择 */}
      <View style={styles.field}>
        <Text style={styles.label}>分类</Text>
        <TouchableOpacity
          style={styles.selector}
          onPress={() => setShowCategoryPicker(true)}
        >
          <Text style={styles.selectorText}>{categoryName}</Text>
          <Ionicons name="chevron-down" size={18} color="#94A3B8" />
        </TouchableOpacity>
      </View>

      {/* 颜色选择 */}
      <View style={styles.field}>
        <Text style={styles.label}>颜色</Text>
        <View style={styles.colorRow}>
          {presetColors.map((c) => (
            <TouchableOpacity
              key={c}
              style={[
                styles.colorDot,
                { backgroundColor: c, borderWidth: color === c ? 3 : 0 },
              ]}
              onPress={() => setColor(c)}
            />
          ))}
        </View>
      </View>

      {/* 图标选择 */}
      <View style={styles.field}>
        <Text style={styles.label}>图标</Text>
        <TouchableOpacity
          style={styles.selector}
          onPress={() => setShowIconList(!showIconList)}
        >
          <Ionicons name={icon as any} size={20} color={color} />
          <Text style={styles.selectorText}>{icon}</Text>
          <Ionicons
            name={showIconList ? 'chevron-up' : 'chevron-down'}
            size={18}
            color="#94A3B8"
          />
        </TouchableOpacity>
        {showIconList && (
          <View style={styles.iconGrid}>
            {ICON_OPTIONS.map((ic) => (
              <TouchableOpacity
                key={ic}
                style={[
                  styles.iconItem,
                  icon === ic && { backgroundColor: color + '20' },
                ]}
                onPress={() => {
                  setIcon(ic);
                  setShowIconList(false);
                }}
              >
                <Ionicons
                  name={ic as any}
                  size={24}
                  color={icon === ic ? color : '#64748B'}
                />
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* 重复类型 */}
      <View style={styles.field}>
        <Text style={styles.label}>重复</Text>
        <View style={styles.chipRow}>
          {REPEAT_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.value}
              style={[
                styles.chip,
                repeatType === opt.value && {
                  backgroundColor: color + '20',
                  borderColor: color,
                },
              ]}
              onPress={() => setRepeatType(opt.value)}
            >
              <Text
                style={[
                  styles.chipText,
                  repeatType === opt.value && { color },
                ]}
              >
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* 标签选择 */}
      <View style={styles.field}>
        <Text style={styles.label}>标签</Text>
        <View style={styles.tagRow}>
          {selectedTagIds
            .map((id) => allTags.find((t) => t.id === id))
            .filter(Boolean)
            .map((tag) => (
              <TagBadge
                key={tag!.id}
                tag={tag!}
                onRemove={(id) => onToggleTag(id)}
              />
            ))}
          <TouchableOpacity
            style={styles.addTagBtn}
            onPress={() => setShowTagPicker(true)}
          >
            <Ionicons name="add-circle-outline" size={18} color="#6366F1" />
            <Text style={styles.addTagText}>
              {selectedTagIds.length === 0 ? '添加标签' : ''}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 标签选择器弹窗 */}
      <TagPicker
        visible={showTagPicker}
        tags={allTags}
        selectedTagIds={selectedTagIds}
        onToggleTag={onToggleTag}
        onCreateTag={onCreateTag}
        onClose={() => setShowTagPicker(false)}
      />

      {/* 备注 */}
      <TextInput
        label="备注"
        placeholder="可选，添加一些备注..."
        value={notes}
        onChangeText={setNotes}
        multiline
        numberOfLines={3}
        style={styles.notesInput}
      />

      {/* 底部按钮 */}
      <View style={styles.actions}>
        <Button
          title="取消"
          variant="secondary"
          onPress={onCancel}
          style={styles.btn}
        />
        <Button
          title="保存"
          variant="primary"
          onPress={handleSubmit}
          style={styles.btn}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 20,
    gap: 20,
    paddingBottom: 40,
  },
  field: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0F172A',
  },
  dateRow: {
    flexDirection: 'row',
    gap: 10,
  },
  dateBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
  },
  dateText: {
    fontSize: 15,
    color: '#0F172A',
  },
  error: {
    fontSize: 12,
    color: '#EF4444',
  },
  selector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
  },
  selectorText: {
    flex: 1,
    fontSize: 15,
    color: '#0F172A',
  },
  colorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  colorDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderColor: '#FFFFFF',
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  iconItem: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  chipText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    alignItems: 'center',
  },
  addTagBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 5,
    paddingHorizontal: 2,
  },
  addTagText: {
    fontSize: 13,
    color: '#6366F1',
    fontWeight: '500',
  },
  notesInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  btn: {
    flex: 1,
  },
  iosPicker: {
    marginTop: 8,
  },
});
