import { create } from 'zustand';
import type { Countdown, SortBy, SortOrder } from '@/types';

// 筛选/排序状态
interface FilterState {
  selectedCategoryId: string | null;   // null = 全部
  sortBy: SortBy;
  sortOrder: SortOrder;
  searchQuery: string;

  setCategory: (id: string | null) => void;
  setSorting: (by: SortBy, order: SortOrder) => void;
  setSearch: (query: string) => void;
  reset: () => void;

  // 对传入的倒计时列表应用所有筛选和排序
  apply: (countdowns: Countdown[]) => Countdown[];
}

export const useFilterStore = create<FilterState>((set, get) => ({
  selectedCategoryId: null,
  sortBy: 'targetDate',
  sortOrder: 'asc',
  searchQuery: '',

  setCategory: (id) => set({ selectedCategoryId: id }),
  setSorting: (by, order) => set({ sortBy: by, sortOrder: order }),
  setSearch: (query) => set({ searchQuery: query }),
  reset: () =>
    set({
      selectedCategoryId: null,
      sortBy: 'targetDate',
      sortOrder: 'asc',
      searchQuery: '',
    }),

  apply: (countdowns) => {
    const { selectedCategoryId, sortBy, sortOrder, searchQuery } = get();
    let result = [...countdowns];

    // 分类筛选
    if (selectedCategoryId !== null) {
      result = result.filter(
        (c) => c.categoryId === selectedCategoryId,
      );
    }

    // 搜索
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter((c) => c.title.toLowerCase().includes(q));
    }

    // 排序
    result.sort((a, b) => {
      let cmp = 0;
      switch (sortBy) {
        case 'title':
          cmp = a.title.localeCompare(b.title);
          break;
        case 'targetDate':
          cmp = a.targetDate - b.targetDate;
          break;
        case 'createdAt':
          cmp = a.createdAt - b.createdAt;
          break;
        case 'updatedAt':
          cmp = a.updatedAt - b.updatedAt;
          break;
        case 'favorite':
          cmp = (a.isFavorite ? 0 : 1) - (b.isFavorite ? 0 : 1);
          break;
      }
      return sortOrder === 'asc' ? cmp : -cmp;
    });

    return result;
  },
}));
