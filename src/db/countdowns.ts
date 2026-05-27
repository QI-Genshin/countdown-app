import { getDatabase } from './database';
import { generateId } from '@/utils/uuid';
import type { Countdown, CountdownInput } from '@/types';

// 获取所有未归档倒计时（按目标日期升序）
export async function getAllCountdowns(): Promise<Countdown[]> {
  const db = getDatabase();
  const rows = await db.getAllAsync<CountdownRow>(
    'SELECT * FROM countdowns WHERE is_archived = 0 ORDER BY target_date ASC',
  );
  return rows.map(mapCountdown);
}

// 按分类获取倒计时
export async function getCountdownsByCategory(
  categoryId: string,
): Promise<Countdown[]> {
  const db = getDatabase();
  const rows = await db.getAllAsync<CountdownRow>(
    'SELECT * FROM countdowns WHERE category_id = ? AND is_archived = 0 ORDER BY target_date ASC',
    [categoryId],
  );
  return rows.map(mapCountdown);
}

// 获取收藏的倒计时
export async function getFavoriteCountdowns(): Promise<Countdown[]> {
  const db = getDatabase();
  const rows = await db.getAllAsync<CountdownRow>(
    'SELECT * FROM countdowns WHERE is_favorite = 1 AND is_archived = 0 ORDER BY target_date ASC',
  );
  return rows.map(mapCountdown);
}

// 按 ID 获取
export async function getCountdownById(
  id: string,
): Promise<Countdown | null> {
  const db = getDatabase();
  const row = await db.getFirstAsync<CountdownRow>(
    'SELECT * FROM countdowns WHERE id = ?',
    [id],
  );
  return row ? mapCountdown(row) : null;
}

// 新建倒计时
export async function insertCountdown(
  input: CountdownInput,
): Promise<Countdown> {
  const db = getDatabase();
  const now = Date.now();
  const id = generateId();

  await db.runAsync(
    `INSERT INTO countdowns
      (id, title, target_date, category_id, color, icon, notes,
       is_favorite, repeat_type, is_archived, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id, input.title, input.targetDate, input.categoryId,
      input.color, input.icon, input.notes,
      input.isFavorite ? 1 : 0, input.repeatType, 0, now, now,
    ],
  );

  return {
    id,
    ...input,
    isArchived: false,
    createdAt: now,
    updatedAt: now,
  };
}

// 更新倒计时
export async function updateCountdown(
  id: string,
  input: Partial<CountdownInput>,
): Promise<void> {
  const db = getDatabase();
  const fields: string[] = [];
  const values: (string | number)[] = [];

  const fieldMap: [keyof CountdownInput, string][] = [
    ['title', 'title'],
    ['targetDate', 'target_date'],
    ['categoryId', 'category_id'],
    ['color', 'color'],
    ['icon', 'icon'],
    ['notes', 'notes'],
    ['isFavorite', 'is_favorite'],
    ['repeatType', 'repeat_type'],
  ];

  for (const [inputKey, dbCol] of fieldMap) {
    if (input[inputKey] !== undefined) {
      fields.push(`${dbCol} = ?`);
      const val = input[inputKey];
      values.push(
        inputKey === 'isFavorite' ? (val ? 1 : 0) : (val as string | number),
      );
    }
  }

  if (fields.length === 0) return;

  fields.push('updated_at = ?');
  values.push(Date.now());
  values.push(id);

  await db.runAsync(
    `UPDATE countdowns SET ${fields.join(', ')} WHERE id = ?`,
    values,
  );
}

// 切换收藏状态
export async function toggleFavorite(id: string): Promise<void> {
  const db = getDatabase();
  await db.runAsync(
    'UPDATE countdowns SET is_favorite = 1 - is_favorite, updated_at = ? WHERE id = ?',
    [Date.now(), id],
  );
}

// 归档倒计时（软删除）
export async function archiveCountdown(id: string): Promise<void> {
  const db = getDatabase();
  await db.runAsync(
    'UPDATE countdowns SET is_archived = 1, updated_at = ? WHERE id = ?',
    [Date.now(), id],
  );
}

// 永久删除
export async function deleteCountdown(id: string): Promise<void> {
  const db = getDatabase();
  await db.runAsync('DELETE FROM countdowns WHERE id = ?', [id]);
}

// 更新 targetDate（重复倒计时到期后自动递进）
export async function updateTargetDate(
  id: string,
  newTargetDate: number,
): Promise<void> {
  const db = getDatabase();
  await db.runAsync(
    'UPDATE countdowns SET target_date = ?, updated_at = ? WHERE id = ?',
    [newTargetDate, Date.now(), id],
  );
}

// ── 内部类型 ──
interface CountdownRow {
  id: string; title: string; target_date: number;
  category_id: string; color: string; icon: string;
  notes: string; is_favorite: number; repeat_type: string;
  is_archived: number; created_at: number; updated_at: number;
}

function mapCountdown(row: CountdownRow): Countdown {
  return {
    id: row.id,
    title: row.title,
    targetDate: row.target_date,
    categoryId: row.category_id,
    color: row.color,
    icon: row.icon,
    notes: row.notes,
    isFavorite: row.is_favorite === 1,
    repeatType: row.repeat_type as Countdown['repeatType'],
    isArchived: row.is_archived === 1,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
