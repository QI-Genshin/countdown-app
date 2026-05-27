import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  type TouchableOpacityProps,
  type StyleProp,
  type ViewStyle,
  type TextStyle,
} from 'react-native';
import { useTheme } from '@/hooks/ThemeContext';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<TouchableOpacityProps, 'style'> {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

// 通用按钮组件（支持暗色模式）
export function Button({
  title,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  icon,
  style,
  textStyle,
  ...rest
}: ButtonProps) {
  const { colors } = useTheme();
  const isDisabled = disabled || loading;

  // 动态颜色（暗色模式下 secondary 背景和文字需要切换）
  const bgColor =
    variant === 'secondary'
      ? colors.surfaceSecondary
      : variant === 'ghost'
        ? 'transparent'
        : variant === 'outline'
          ? 'transparent'
          : variant === 'danger'
            ? colors.danger
            : colors.primary;

  const txtColor =
    variant === 'primary' || variant === 'danger'
      ? '#FFFFFF'
      : variant === 'secondary'
        ? colors.text
        : colors.primary;

  const borderStyle =
    variant === 'outline'
      ? { borderWidth: 1.5 as const, borderColor: colors.primary }
      : {};

  const spinnerColor =
    variant === 'primary' || variant === 'danger' ? '#FFFFFF' : colors.primary;

  return (
    <TouchableOpacity
      style={[
        s.base,
        s[`size_${size}`],
        { backgroundColor: bgColor },
        borderStyle,
        isDisabled && s.disabled,
        style,
      ]}
      disabled={isDisabled}
      activeOpacity={0.7}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator size="small" color={spinnerColor} />
      ) : (
        <>
          {icon}
          <Text
            style={[
              s.text,
              s[`textSize_${size}`],
              { color: txtColor },
              isDisabled && s.textDisabled,
              textStyle,
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    gap: 8,
  },
  size_sm: { paddingVertical: 8, paddingHorizontal: 14 },
  size_md: { paddingVertical: 12, paddingHorizontal: 20 },
  size_lg: { paddingVertical: 14, paddingHorizontal: 24 },
  text: { fontWeight: '600' },
  textSize_sm: { fontSize: 13 },
  textSize_md: { fontSize: 15 },
  textSize_lg: { fontSize: 17 },
  disabled: { opacity: 0.5 },
  textDisabled: { opacity: 0.7 },
});
