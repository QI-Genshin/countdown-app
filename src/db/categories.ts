import { getDatabase } from './database';
import { generateId } from '@/utils/uuid';
import type { Category, CategoryInput } from '@/types';

// 获取所有分类（按 sort_order 排序）
export async function getAllCategories(): Promise<Category[]> {
  const db = getDatabase();
  const rows = await db.getAllAsync<{
    id: string; name: string; color: string; icon: string;
    sort_order: number; created_at: number;
  }>('SELECT * FROM categories ORDER BY sort_order ASC, created_at ASC');
  return rows.map(mapCategory);
}

// 按 ID 获取分类
export async function getCategoryById(id: string): Promise<Category | null> {
  const db = getDatabase();
  const row = await db.getFirstAsync<{
    id: string; name: string; color: string; icon: string;
    sort_order: number; created_at: number;
  }>('SELECT * FROM categories WHERE id = ?', [id]);
  return row ? mapCategory(row) : null;
}

// 新建分类
export async function insertCategory(input: CategoryInput): Promise<Category> {
  const db = getDatabase();
  const now = Date.now();
  const id = generateId();

  await db.runAsync(
    `INSERT INTO categories (id, name, color, icon, sort_order, created_at)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [id, input.name, input.color, input.icon, 0, now],
  );

  return { id, ...input, sortOrder: 0, createdAt: now };
}

// 更新分类
export async function updateCategory(
  id: string,
  input: Partial<CategoryInput>,
): Promise<void> {
  const db = getDatabase();
  const fields: string[] = [];
  const values: (string | number)[] = [];

  if (input.name !== undefined) { fields.push('name = ?'); values.push(input.name); }
  if (input.color !== undefined) { fields.push('color = ?'); values.push(input.color); }
  if (input.icon !== undefined) { fields.push('icon = ?'); values.push(input.icon); }

  if (fields.length === 0) return;

  values.push(id);
  await db.runAsync(
    `UPDATE categories SET ${fields.join(', ')} WHERE id = ?`,
    values,
  );
}

// 更新排序序号
export async function updateCategorySortOrder(
  id: string,
  sortOrder: number,
): Promise<void> {
  const db = getDatabase();
  await db.runAsync('UPDATE categories SET sort_order = ? WHERE id = ?', [
    sortOrder,
    id,
  ]);
}

// 删除分类（关联的倒计时 category_id 会变为空串）
export async function deleteCategory(id: string): Promise<void> {
  const db = getDatabase();
  await db.runAsync('DELETE FROM categories WHERE id = ?', [id]);
}

// 获取某分类下的倒计时数量
export async function getCategoryCountdownCount(id: string): Promise<number> {
  const db = getDatabase();
  const row = await db.getFirstAsync<{ count: number }>(
    'SELECT COUNT(*) as count FROM countdowns WHERE category_id = ? AND is_archived = 0',
    [id],
  );
  return row?.count ?? 0;
}

// 数据库行 → Category 实体映射
function mapCategory(row: {
  id: string; name: string; color: string; icon: string;
  sort_order: number; created_at: number;
}): Category {
  return {
    id: row.id,
    name: row.name,
    color: row.color,
    icon: row.icon,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
  };
}
