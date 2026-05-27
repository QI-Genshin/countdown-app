// 标签实体
export interface Tag {
  id: string;
  name: string;
  color: string;
}

// 倒计时-标签关联
export interface CountdownTag {
  countdownId: string;
  tagId: string;
}
