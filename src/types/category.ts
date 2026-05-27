// 分类实体
export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
  sortOrder: number;
  createdAt: number;
}

// 新建/编辑分类 DTO
export interface CategoryInput {
  name: string;
  color: string;
  icon: string;
}
