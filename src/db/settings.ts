import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AppSettings } from '@/types';
import { DEFAULT_SETTINGS } from '@/types';

const SETTINGS_KEY = '@app_settings';

// 读取应用设置
export async function getSettings(): Promise<AppSettings> {
  try {
    const raw = await AsyncStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    // 合并默认值（防止新增字段缺失）
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

// 保存应用设置
export async function saveSettings(
  partial: Partial<AppSettings>,
): Promise<AppSettings> {
  const current = await getSettings();
  const merged = { ...current, ...partial };
  await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(merged));
  return merged;
}

// 重置为默认设置
export async function resetSettings(): Promise<AppSettings> {
  await AsyncStorage.removeItem(SETTINGS_KEY);
  return { ...DEFAULT_SETTINGS };
}
