// 重复类型
export type RepeatType = 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';

// 排序方式
export type SortBy =
  | 'title'
  | 'targetDate'
  | 'createdAt'
  | 'updatedAt'
  | 'favorite';

export type SortOrder = 'asc' | 'desc';

// 倒计时实体
export interface Countdown {
  id: string;
  title: string;
  targetDate: number; // Unix 毫秒时间戳
  categoryId: string; // 关联分类 id，空串表示未分类
  color: string; // 十六进制颜色
  icon: string; // Ionicons 图标名
  notes: string;
  isFavorite: boolean;
  repeatType: RepeatType;
  isArchived: boolean;
  createdAt: number;
  updatedAt: number;
}

// 新建/编辑倒计时 DTO
export interface CountdownInput {
  title: string;
  targetDate: number;
  categoryId: string;
  color: string;
  icon: string;
  notes: string;
  isFavorite: boolean;
  repeatType: RepeatType;
}
