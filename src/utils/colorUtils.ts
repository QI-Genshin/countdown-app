import { presetColors } from '@/theme';

// 从预置颜色中随机选一个
export function getRandomPresetColor(): string {
  return presetColors[Math.floor(Math.random() * presetColors.length)];
}

// 计算颜色的相对亮度（用于判断该用深色还是浅色文字）
export function getColorLuminance(hex: string): number {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  // sRGB 相对亮度公式
  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

// 判断颜色应该搭配浅色还是深色文字
export function getTextColorForBg(hex: string): '#FFFFFF' | '#0F172A' {
  return getColorLuminance(hex) > 0.5 ? '#0F172A' : '#FFFFFF';
}
