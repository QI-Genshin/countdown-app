import type { RepeatType, SortBy, TriggerType } from '@/types';

// 重复类型选项 (用于 Picker)
export const REPEAT_OPTIONS: { label: string; value: RepeatType }[] = [
  { label: '不重复', value: 'none' },
  { label: '每天', value: 'daily' },
  { label: '每周', value: 'weekly' },
  { label: '每月', value: 'monthly' },
  { label: '每年', value: 'yearly' },
];

// 排序选项
export const SORT_OPTIONS: { label: string; value: SortBy }[] = [
  { label: '目标日期', value: 'targetDate' },
  { label: '标题', value: 'title' },
  { label: '创建时间', value: 'createdAt' },
  { label: '收藏', value: 'favorite' },
];

// 提醒触发选项
export const REMINDER_OPTIONS: { label: string; value: TriggerType }[] = [
  { label: '到期时', value: 'at-target' },
  { label: '提前 1 小时', value: '1h-before' },
  { label: '提前 1 天', value: '1d-before' },
  { label: '提前 1 周', value: '1w-before' },
  { label: '自定义', value: 'custom' },
];

// 常用图标列表 (Ionicons 名称)
export const ICON_OPTIONS = [
  'timer-outline',
  'heart-outline',
  'star-outline',
  'airplane-outline',
  'business-outline',
  'calendar-outline',
  'gift-outline',
  'school-outline',
  'fitness-outline',
  'musical-notes-outline',
  'book-outline',
  'cafe-outline',
  'paw-outline',
  'home-outline',
  'car-outline',
  'briefcase-outline',
  'cash-outline',
  'restaurant-outline',
] as const;

// 空分类 ID (用于表示"未分类")
export const UNCATEGORIZED_ID = '';

// 应用名称
export const APP_NAME = '倒数日';
