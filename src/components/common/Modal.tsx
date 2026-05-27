import React, { useEffect, useRef } from 'react';
import {
  Modal as RNModal,
  View,
  Text,
  TouchableOpacity,
  Pressable,
  Animated,
  StyleSheet,
  Dimensions,
  type ModalProps as RNModalProps,
} from 'react-native';

interface ModalProps extends Omit<RNModalProps, 'onRequestClose'> {
  visible: boolean;
  title?: string;
  onClose: () => void;
  children: React.ReactNode;
}

// 通用模态框（底部弹出式）
export function Modal({
  visible,
  title,
  onClose,
  children,
  ...rest
}: ModalProps) {
  const translateY = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    if (visible) {
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        damping: 20,
        stiffness: 200,
      }).start();
    } else {
      translateY.setValue(300);
    }
  }, [visible, translateY]);

  return (
    <RNModal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      {...rest}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Animated.View
          style={[styles.sheet, { transform: [{ translateY }] }]}
        >
          {/* 阻止点击穿透 */}
          <Pressable onPress={(e) => e.stopPropagation()}>
            {/* 拖拽指示条 */}
            <View style={styles.handle} />

            {/* 标题栏 */}
            {title && (
              <View style={styles.header}>
                <Text style={styles.title}>{title}</Text>
                <TouchableOpacity onPress={onClose}>
                  <Text style={styles.closeBtn}>关闭</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* 内容 */}
            <View style={styles.body}>{children}</View>
          </Pressable>
        </Animated.View>
      </Pressable>
    </RNModal>
  );
}

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: SCREEN_HEIGHT * 0.8,
    paddingBottom: 34, // safe area bottom
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E2E8F0',
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: '#0F172A',
  },
  closeBtn: {
    fontSize: 15,
    color: '#6366F1',
    fontWeight: '500',
  },
  body: {
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
});
