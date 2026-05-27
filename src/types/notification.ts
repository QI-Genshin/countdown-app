// 通知触发类型
export type TriggerType =
  | 'at-target'   // 到期时
  | '1h-before'   // 提前 1 小时
  | '1d-before'   // 提前 1 天
  | '1w-before'   // 提前 1 周
  | 'custom';     // 自定义

// 通知渠道
export type NotificationChannel = 'countdown-reminder' | 'countdown-alert';

// 通知规则实体
export interface NotificationRule {
  id: string;
  countdownId: string;
  triggerType: TriggerType;
  customMinutes: number | null; // triggerType === 'custom' 时使用
  enabled: boolean;
}
