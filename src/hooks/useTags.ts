import { useState, useEffect, useCallback } from 'react';
import * as tagsDb from '@/db/tags';
import type { Tag } from '@/types';

// 标签数据 Hook（在需要标签的页面中调用）
export function useTags(countdownId?: string) {
  const [tags, setTags] = useState<Tag[]>([]);
  const [countdownTags, setCountdownTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(false);

  // 加载所有标签
  const loadAll = useCallback(async () => {
    setLoading(true);
    const all = await tagsDb.getAllTags();
    setTags(all);
    setLoading(false);
  }, []);

  // 加载某倒计时的标签
  const loadForCountdown = useCallback(async (cdId: string) => {
    const list = await tagsDb.getTagsForCountdown(cdId);
    setCountdownTags(list);
  }, []);

  // 创建标签
  const createTag = useCallback(async (name: string, color?: string) => {
    const tag = await tagsDb.insertTag(name, color);
    setTags((prev) => [...prev, tag]);
    return tag;
  }, []);

  // 删除标签
  const deleteTag = useCallback(async (id: string) => {
    await tagsDb.deleteTag(id);
    setTags((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // 设置倒计时的标签
  const updateCountdownTags = useCallback(
    async (cdId: string, tagIds: string[]) => {
      await tagsDb.setTagsForCountdown(cdId, tagIds);
      await loadForCountdown(cdId);
    },
    [loadForCountdown],
  );

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  useEffect(() => {
    if (countdownId) {
      loadForCountdown(countdownId);
    }
  }, [countdownId, loadForCountdown]);

  return {
    tags,
    countdownTags,
    loading,
    loadAll,
    loadForCountdown,
    createTag,
    deleteTag,
    updateCountdownTags,
  };
}
