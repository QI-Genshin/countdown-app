import { useCategoryStore } from '@/store/categoryStore';

// 分类数据 Hook
export function useCategories() {
  const categories = useCategoryStore((s) => s.categories);
  const isLoading = useCategoryStore((s) => s.isLoading);
  const error = useCategoryStore((s) => s.error);
  const loadAll = useCategoryStore((s) => s.loadAll);
  const add = useCategoryStore((s) => s.add);
  const update = useCategoryStore((s) => s.update);
  const remove = useCategoryStore((s) => s.remove);
  const reorder = useCategoryStore((s) => s.reorder);
  const getById = useCategoryStore((s) => s.getById);

  return {
    categories,
    isLoading,
    error,
    loadAll,
    add,
    update,
    remove,
    reorder,
    getById,
  };
}
