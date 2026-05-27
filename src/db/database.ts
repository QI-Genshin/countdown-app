import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase | null = null;

// 获取数据库实例（单例）
export function getDatabase(): SQLite.SQLiteDatabase {
  if (!db) {
    throw new Error('数据库尚未初始化，请先调用 initDatabase()');
  }
  return db;
}

// 建表 SQL
const SCHEMA = `
-- 分类表
CREATE TABLE IF NOT EXISTS categories (
  id         TEXT PRIMARY KEY,
  name       TEXT NOT NULL,
  color      TEXT NOT NULL DEFAULT '#6366F1',
  icon       TEXT NOT NULL DEFAULT 'timer-outline',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);

-- 倒计时表
CREATE TABLE IF NOT EXISTS countdowns (
  id          TEXT PRIMARY KEY,
  title       TEXT NOT NULL,
  target_date INTEGER NOT NULL,
  category_id TEXT NOT NULL DEFAULT '',
  color       TEXT NOT NULL DEFAULT '#6366F1',
  icon        TEXT NOT NULL DEFAULT 'timer-outline',
  notes       TEXT NOT NULL DEFAULT '',
  is_favorite INTEGER NOT NULL DEFAULT 0,
  repeat_type TEXT NOT NULL DEFAULT 'none',
  is_archived INTEGER NOT NULL DEFAULT 0,
  created_at  INTEGER NOT NULL,
  updated_at  INTEGER NOT NULL,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET DEFAULT
);

-- 标签表
CREATE TABLE IF NOT EXISTS tags (
  id    TEXT PRIMARY KEY,
  name  TEXT NOT NULL,
  color TEXT NOT NULL DEFAULT '#A78BFA'
);

-- 倒计时-标签关联表（多对多）
CREATE TABLE IF NOT EXISTS countdown_tags (
  countdown_id TEXT NOT NULL,
  tag_id       TEXT NOT NULL,
  PRIMARY KEY (countdown_id, tag_id),
  FOREIGN KEY (countdown_id) REFERENCES countdowns(id) ON DELETE CASCADE,
  FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE
);

-- 通知规则表
CREATE TABLE IF NOT EXISTS notification_rules (
  id             TEXT PRIMARY KEY,
  countdown_id   TEXT NOT NULL,
  trigger_type   TEXT NOT NULL DEFAULT 'at-target',
  custom_minutes INTEGER,
  enabled        INTEGER NOT NULL DEFAULT 1,
  FOREIGN KEY (countdown_id) REFERENCES countdowns(id) ON DELETE CASCADE
);

-- 索引：按分类查询倒计时
CREATE INDEX IF NOT EXISTS idx_countdowns_category
  ON countdowns(category_id);

-- 索引：按目标日期排序
CREATE INDEX IF NOT EXISTS idx_countdowns_target_date
  ON countdowns(target_date);

-- 索引：通知规则关联查询
CREATE INDEX IF NOT EXISTS idx_notification_rules_countdown
  ON notification_rules(countdown_id);
`;

// 初始化数据库，创建表结构
export async function initDatabase(): Promise<void> {
  db = await SQLite.openDatabaseAsync('countdown.db', {
    useNewConnection: true,
  });

  // 启用外键约束
  await db.execAsync('PRAGMA foreign_keys = ON;');

  // 执行建表 migration
  await db.execAsync(SCHEMA);
}

// 关闭数据库连接
export async function closeDatabase(): Promise<void> {
  if (db) {
    await db.closeAsync();
    db = null;
  }
}
