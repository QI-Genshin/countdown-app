import { getDatabase } from './database';
import { generateId } from '@/utils/uuid';
import type { Tag, CountdownTag } from '@/types';

// 获取所有标签
export async function getAllTags(): Promise<Tag[]> {
  const db = getDatabase();
  const rows = await db.getAllAsync<{ id: string; name: string; color: string }>(
    'SELECT * FROM tags ORDER BY name ASC',
  );
  return rows.map((r) => ({ ...r }));
}

// 新建标签
export async function insertTag(
  name: string,
  color: string = '#A78BFA',
): Promise<Tag> {
  const db = getDatabase();
  const id = generateId();
  await db.runAsync('INSERT INTO tags (id, name, color) VALUES (?, ?, ?)', [
    id,
    name,
    color,
  ]);
  return { id, name, color };
}

// 更新标签
export async function updateTag(
  id: string,
  name?: string,
  color?: string,
): Promise<void> {
  const db = getDatabase();
  const fields: string[] = [];
  const vals: string[] = [];

  if (name) { fields.push('name = ?'); vals.push(name); }
  if (color) { fields.push('color = ?'); vals.push(color); }
  if (fields.length === 0) return;

  vals.push(id);
  await db.runAsync(
    `UPDATE tags SET ${fields.join(', ')} WHERE id = ?`,
    vals,
  );
}

// 删除标签（级联删除关联记录）
export async function deleteTag(id: string): Promise<void> {
  const db = getDatabase();
  await db.runAsync('DELETE FROM tags WHERE id = ?', [id]);
}

// 获取某个倒计时的所有标签
export async function getTagsForCountdown(
  countdownId: string,
): Promise<Tag[]> {
  const db = getDatabase();
  const rows = await db.getAllAsync<{ id: string; name: string; color: string }>(
    `SELECT t.id, t.name, t.color
     FROM tags t
     INNER JOIN countdown_tags ct ON t.id = ct.tag_id
     WHERE ct.countdown_id = ?
     ORDER BY t.name ASC`,
    [countdownId],
  );
  return rows.map((r) => ({ ...r }));
}

// 给倒计时添加标签
export async function addTagToCountdown(
  countdownId: string,
  tagId: string,
): Promise<void> {
  const db = getDatabase();
  await db.runAsync(
    'INSERT OR IGNORE INTO countdown_tags (countdown_id, tag_id) VALUES (?, ?)',
    [countdownId, tagId],
  );
}

// 移除倒计时的标签
export async function removeTagFromCountdown(
  countdownId: string,
  tagId: string,
): Promise<void> {
  const db = getDatabase();
  await db.runAsync(
    'DELETE FROM countdown_tags WHERE countdown_id = ? AND tag_id = ?',
    [countdownId, tagId],
  );
}

// 获取所有倒计时-标签关联（返回 map: countdownId -> Tag[]）
export async function getAllCountdownTags(): Promise<Record<string, Tag[]>> {
  const db = getDatabase();
  const rows = await db.getAllAsync<{
    countdown_id: string;
    id: string;
    name: string;
    color: string;
  }>(
    `SELECT ct.countdown_id, t.id, t.name, t.color
     FROM countdown_tags ct
     INNER JOIN tags t ON ct.tag_id = t.id
     ORDER BY t.name ASC`,
  );
  const map: Record<string, Tag[]> = {};
  for (const r of rows) {
    if (!map[r.countdown_id]) map[r.countdown_id] = [];
    map[r.countdown_id].push({ id: r.id, name: r.name, color: r.color });
  }
  return map;
}

// 批量设置倒计时的标签（先清空再添加）
export async function setTagsForCountdown(
  countdownId: string,
  tagIds: string[],
): Promise<void> {
  const db = getDatabase();
  await db.withTransactionAsync(async () => {
    await db.runAsync(
      'DELETE FROM countdown_tags WHERE countdown_id = ?',
      [countdownId],
    );
    for (const tagId of tagIds) {
      await db.runAsync(
        'INSERT OR IGNORE INTO countdown_tags (countdown_id, tag_id) VALUES (?, ?)',
        [countdownId, tagId],
      );
    }
  });
}
