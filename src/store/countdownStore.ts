import { create } from 'zustand';
import type { Countdown, CountdownInput } from '@/types';
import * as countdownDb from '@/db/countdowns';

// 倒计时状态
interface CountdownState {
  countdowns: Countdown[];
  isLoading: boolean;
  error: string | null;

  // 数据加载
  loadAll: () => Promise<void>;

  // CRUD
  add: (input: CountdownInput) => Promise<string>;
  update: (id: string, input: Partial<CountdownInput>) => Promise<void>;
  remove: (id: string) => Promise<void>;

  // 快捷操作
  toggleFavorite: (id: string) => Promise<void>;
  archive: (id: string) => Promise<void>;

  // 衍生查询
  getById: (id: string) => Countdown | undefined;
  getByCategory: (categoryId: string) => Countdown[];
  getFavorites: () => Countdown[];
}

export const useCountdownStore = create<CountdownState>((set, get) => ({
  countdowns: [],
  isLoading: false,
  error: null,

  // ── 加载全部倒计时 ──
  loadAll: async () => {
    set({ isLoading: true, error: null });
    try {
      const countdowns = await countdownDb.getAllCountdowns();
      set({ countdowns, isLoading: false });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : '加载失败',
        isLoading: false,
      });
    }
  },

  // ── 新建 ──
  add: async (input) => {
    const item = await countdownDb.insertCountdown(input);
    set((s) => ({
      countdowns: [...s.countdowns, item].sort(
        (a, b) => a.targetDate - b.targetDate,
      ),
    }));
    return item.id;
  },

  // ── 更新 ──
  update: async (id, input) => {
    await countdownDb.updateCountdown(id, input);
    set((s) => ({
      countdowns: s.countdowns
        .map((c) =>
          c.id === id
            ? { ...c, ...input, updatedAt: Date.now() }
            : c,
        )
        .sort((a, b) => a.targetDate - b.targetDate),
    }));
  },

  // ── 删除 ──
  remove: async (id) => {
    await countdownDb.deleteCountdown(id);
    set((s) => ({
      countdowns: s.countdowns.filter((c) => c.id !== id),
    }));
  },

  // ── 收藏切换 ──
  toggleFavorite: async (id) => {
    await countdownDb.toggleFavorite(id);
    set((s) => ({
      countdowns: s.countdowns.map((c) =>
        c.id === id
          ? { ...c, isFavorite: !c.isFavorite, updatedAt: Date.now() }
          : c,
      ),
    }));
  },

  // ── 归档 ──
  archive: async (id) => {
    await countdownDb.archiveCountdown(id);
    set((s) => ({
      countdowns: s.countdowns.filter((c) => c.id !== id),
    }));
  },

  // ── 衍生查询 ──
  getById: (id) => get().countdowns.find((c) => c.id === id),
  getByCategory: (categoryId) =>
    get().countdowns.filter((c) => c.categoryId === categoryId),
  getFavorites: () => get().countdowns.filter((c) => c.isFavorite),
}));
