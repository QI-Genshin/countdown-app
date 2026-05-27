import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useMemo,
} from 'react';
import { calcTimeRemaining } from '@/utils/countdownCalculator';
import type { TimeRemaining } from '@/utils/countdownCalculator';

// ── 全局 Timer Context ──
// 整个应用共享一个 1 秒定时器，避免每个卡片独立 setInterval

const TimerContext = createContext<number>(Date.now());

// Timer Provider: 每秒更新当前时间戳
export function TimerProvider({ children }: { children: React.ReactNode }) {
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  return <TimerContext.Provider value={now}>{children}</TimerContext.Provider>;
}

// 获取当前时间戳
export function useNow(): number {
  return useContext(TimerContext);
}

// 计算并返回实时的剩余时间（每秒更新）
export function useTimeRemaining(targetDate: number): TimeRemaining {
  const now = useNow();
  return useMemo(() => calcTimeRemaining(targetDate, now), [targetDate, now]);
}
