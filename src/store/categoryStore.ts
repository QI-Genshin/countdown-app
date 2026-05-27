import { create } from 'zustand';
import type { Category, CategoryInput } from '@/types';
import * as categoryDb from '@/db/categories';

// 分类状态
interface CategoryState {
  categories: Category[];
  isLoading: boolean;
  error: string | null;

  loadAll: () => Promise<void>;
  add: (input: CategoryInput) => Promise<string>;
  update: (id: string, input: Partial<CategoryInput>) => Promise<void>;
  remove: (id: string) => Promise<void>;
  reorder: (orderedIds: string[]) => Promise<void>;
  getById: (id: string) => Category | undefined;
}

export const useCategoryStore = create<CategoryState>((set, get) => ({
  categories: [],
  isLoading: false,
  error: null,

  loadAll: async () => {
    set({ isLoading: true, error: null });
    try {
      const categories = await categoryDb.getAllCategories();
      set({ categories, isLoading: false });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : '加载分类失败',
        isLoading: false,
      });
    }
  },

  add: async (input) => {
    const category = await categoryDb.insertCategory(input);
    set((s) => ({ categories: [...s.categories, category] }));
    return category.id;
  },

  update: async (id, input) => {
    await categoryDb.updateCategory(id, input);
    set((s) => ({
      categories: s.categories.map((c) =>
        c.id === id ? { ...c, ...input } : c,
      ),
    }));
  },

  remove: async (id) => {
    await categoryDb.deleteCategory(id);
    set((s) => ({
      categories: s.categories.filter((c) => c.id !== id),
    }));
  },

  // 拖拽排序后批量更新 sort_order
  reorder: async (orderedIds) => {
    for (let i = 0; i < orderedIds.length; i++) {
      await categoryDb.updateCategorySortOrder(orderedIds[i], i);
    }
    set((s) => {
      const map = new Map(s.categories.map((c) => [c.id, c]));
      const reordered = orderedIds
        .map((id, i) => {
          const cat = map.get(id);
          return cat ? { ...cat, sortOrder: i } : null;
        })
        .filter(Boolean) as Category[];
      return { categories: reordered };
    });
  },

  getById: (id) => get().categories.find((c) => c.id === id),
}));
