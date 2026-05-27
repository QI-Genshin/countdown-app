import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';

interface ProgressBarProps {
  progress: number;  // 0 ~ 1
  color?: string;
  height?: number;
  animated?: boolean;
}

// 线性进度条
export function ProgressBar({
  progress,
  color = '#6366F1',
  height = 4,
  animated = true,
}: ProgressBarProps) {
  const animWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const target = Math.max(0, Math.min(1, progress));
    if (animated) {
      Animated.timing(animWidth, {
        toValue: target,
        duration: 600,
        useNativeDriver: false,
      }).start();
    } else {
      animWidth.setValue(target);
    }
  }, [progress, animated, animWidth]);

  return (
    <View style={[styles.track, { height, borderRadius: height / 2 }]}>
      <Animated.View
        style={[
          styles.fill,
          {
            height,
            borderRadius: height / 2,
            backgroundColor: color,
            width: animWidth.interpolate({
              inputRange: [0, 1],
              outputRange: ['0%', '100%'],
            }),
          },
        ]}
      />
    </View>
  );
}

// 圆形进度条
export function CircleProgressBar({
  progress,
  color = '#6366F1',
  size = 48,
}: {
  progress: number;
  color?: string;
  size?: number;
}) {
  const animProgress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animProgress, {
      toValue: progress,
      duration: 600,
      useNativeDriver: false,
    }).start();
  }, [progress, animProgress]);

  // 用旋转的半圆模拟环形进度
  const clampedProgress = Math.max(0, Math.min(1, progress));

  return (
    <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2 }]}>
      <View
        style={[
          styles.circleInner,
          {
            width: size - 6,
            height: size - 6,
            borderRadius: (size - 6) / 2,
          },
        ]}
      />
      <View
        style={[
          styles.circleFill,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderColor: color,
            borderWidth: 3,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    backgroundColor: '#F1F5F9',
    overflow: 'hidden',
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
  circle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleInner: {
    backgroundColor: '#FFFFFF',
    position: 'absolute',
  },
  circleFill: {
    position: 'absolute',
    borderLeftColor: 'transparent',
    borderBottomColor: 'transparent',
    transform: [{ rotate: '45deg' }],
  },
});
