import type { RepeatType } from '@/types';

// 剩余时间计算结果
export interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;   // 总剩余秒数
  isExpired: boolean;      // 是否已过期
  progressRatio: number;   // 已过比例 0~1（用于进度条）
}

// 计算距离目标日期的剩余时间
export function calcTimeRemaining(
  targetDate: number,
  now: number = Date.now(),
): TimeRemaining {
  const diff = targetDate - now;
  const isExpired = diff <= 0;
  const absDiff = Math.abs(diff);

  const totalSeconds = Math.floor(absDiff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  // 进度条比例：从现在到目标日期之间的进度
  // 默认设 30 天为一个完整周期
  const ratio = isExpired ? 1 : Math.min(days / 30, 1);

  return {
    days: isExpired ? days : days,
    hours: isExpired ? hours : hours,
    minutes: isExpired ? minutes : minutes,
    seconds: isExpired ? seconds : seconds,
    totalSeconds: isExpired ? -absDiff : absDiff,
    isExpired,
    progressRatio: ratio,
  };
}

// 天数差（忽略时分秒）
export function getDayDiff(targetDate: number, now: number = Date.now()): number {
  const targetDay = new Date(targetDate);
  targetDay.setHours(0, 0, 0, 0);
  const nowDay = new Date(now);
  nowDay.setHours(0, 0, 0, 0);
  return Math.ceil((targetDay.getTime() - nowDay.getTime()) / 86400000);
}

// 获取下一个目标日期（用于重复倒计时）
export function getNextTargetDate(
  currentTargetDate: number,
  repeatType: RepeatType,
  now: number = Date.now(),
): number | null {
  if (repeatType === 'none') return null;

  const target = new Date(currentTargetDate);
  const current = new Date(now);

  // 不断递进直到超过当前时间
  let next = new Date(target);
  let safety = 0;
  while (next.getTime() <= current.getTime() && safety < 1000) {
    switch (repeatType) {
      case 'daily':
        next.setDate(next.getDate() + 1);
        break;
      case 'weekly':
        next.setDate(next.getDate() + 7);
        break;
      case 'monthly':
        next.setMonth(next.getMonth() + 1);
        break;
      case 'yearly':
        next.setFullYear(next.getFullYear() + 1);
        break;
    }
    safety++;
  }

  return safety >= 1000 ? null : next.getTime();
}
