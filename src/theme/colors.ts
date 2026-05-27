// 浅色模式色板
export const lightColors = {
  // 品牌色
  primary: '#6366F1',
  primaryLight: '#818CF8',
  primaryDark: '#4F46E5',

  // 功能色
  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',
  info: '#3B82F6',

  // 表面色
  background: '#FFFFFF',
  surface: '#F8FAFC',
  surfaceSecondary: '#F1F5F9',
  card: '#FFFFFF',

  // 文字色
  text: '#0F172A',
  textSecondary: '#475569',
  textTertiary: '#94A3B8',
  textInverse: '#FFFFFF',

  // 边框色
  border: '#E2E8F0',
  borderLight: '#F1F5F9',

  // 分割线
  divider: '#F1F5F9',
} as const;

// 深色模式色板
export const darkColors = {
  primary: '#818CF8',
  primaryLight: '#A5B4FC',
  primaryDark: '#6366F1',

  success: '#4ADE80',
  warning: '#FBBF24',
  danger: '#F87171',
  info: '#60A5FA',

  background: '#0F172A',
  surface: '#1E293B',
  surfaceSecondary: '#334155',
  card: '#1E293B',

  text: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textTertiary: '#64748B',
  textInverse: '#0F172A',

  border: '#334155',
  borderLight: '#1E293B',

  divider: '#1E293B',
} as const;

// 预置倒计时颜色 (共 12 色，用于用户选择)
export const presetColors = [
  '#EF4444', // 红
  '#F97316', // 橙
  '#F59E0B', // 黄
  '#22C55E', // 绿
  '#14B8A6', // 青
  '#3B82F6', // 蓝
  '#6366F1', // 紫
  '#A855F7', // 紫罗兰
  '#EC4899', // 粉
  '#78716C', // 灰棕
  '#6B7280', // 灰
  '#0F172A', // 黑
] as const;

// 颜色令牌结构（不限定具体色值，适配 light/dark 两套色板）
export interface ColorScheme {
  primary: string;
  primaryLight: string;
  primaryDark: string;
  success: string;
  warning: string;
  danger: string;
  info: string;
  background: string;
  surface: string;
  surfaceSecondary: string;
  card: string;
  text: string;
  textSecondary: string;
  textTertiary: string;
  textInverse: string;
  border: string;
  borderLight: string;
  divider: string;
}
