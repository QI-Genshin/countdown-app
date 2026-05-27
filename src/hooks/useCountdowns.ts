import { useMemo } from 'react';
import { useCountdownStore } from '@/store/countdownStore';
import { useFilterStore } from '@/store/filterStore';

// 带筛选和排序的倒计时列表 Hook
export function useCountdowns() {
  const countdowns = useCountdownStore((s) => s.countdowns);
  const isLoading = useCountdownStore((s) => s.isLoading);
  const error = useCountdownStore((s) => s.error);
  const loadAll = useCountdownStore((s) => s.loadAll);
  const add = useCountdownStore((s) => s.add);
  const update = useCountdownStore((s) => s.update);
  const remove = useCountdownStore((s) => s.remove);
  const toggleFavorite = useCountdownStore((s) => s.toggleFavorite);
  const archive = useCountdownStore((s) => s.archive);
  const getById = useCountdownStore((s) => s.getById);

  const filterApply = useFilterStore((s) => s.apply);

  // 经过筛选/排序后的列表
  const filteredList = useMemo(
    () => filterApply(countdowns),
    [countdowns, filterApply],
  );

  return {
    countdowns: filteredList,
    allCountdowns: countdowns,
    isLoading,
    error,
    loadAll,
    add,
    update,
    remove,
    toggleFavorite,
    archive,
    getById,
  };
}
