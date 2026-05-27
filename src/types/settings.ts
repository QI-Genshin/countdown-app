import type { TriggerType } from './notification';

// 应用设置
export interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  defaultColor: string;
  defaultReminder: TriggerType;
  hapticEnabled: boolean;
}

// 设置默认值
export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'system',
  defaultColor: '#6366F1',
  defaultReminder: 'at-target',
  hapticEnabled: true,
};
