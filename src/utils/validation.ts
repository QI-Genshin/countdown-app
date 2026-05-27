// 表单校验工具

interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

// 校验倒计时表单
export function validateCountdownForm(data: {
  title: string;
  targetDate: number;
}): ValidationResult {
  const errors: Record<string, string> = {};

  // 标题不能为空
  if (!data.title.trim()) {
    errors.title = '请输入倒计时标题';
  } else if (data.title.trim().length > 50) {
    errors.title = '标题不能超过 50 个字符';
  }

  // 目标日期不能为空且必须合法
  if (!data.targetDate || isNaN(data.targetDate)) {
    errors.targetDate = '请选择目标日期';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

// 校验分类表单
export function validateCategoryForm(data: {
  name: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.name.trim()) {
    errors.name = '请输入分类名称';
  } else if (data.name.trim().length > 20) {
    errors.name = '分类名称不能超过 20 个字符';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
