import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Modal } from '@/components/common/Modal';
import type { Category } from '@/types';

interface CategoryPickerProps {
  visible: boolean;
  categories: Category[];
  selectedId: string;
  onSelect: (id: string) => void;
  onClose: () => void;
  onCreateNew: () => void;
}

// 分类选择器（底部弹出）
export function CategoryPicker({
  visible,
  categories,
  selectedId,
  onSelect,
  onClose,
  onCreateNew,
}: CategoryPickerProps) {
  return (
    <Modal visible={visible} title="选择分类" onClose={onClose}>
      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {/* 未分类选项 */}
        <TouchableOpacity
          style={[
            styles.item,
            selectedId === '' && styles.itemSelected,
          ]}
          onPress={() => {
            onSelect('');
            onClose();
          }}
        >
          <View style={[styles.iconBox, { backgroundColor: '#F1F5F9' }]}>
            <Ionicons name="apps-outline" size={20} color="#94A3B8" />
          </View>
          <Text style={styles.itemText}>未分类</Text>
          {selectedId === '' && (
            <Ionicons name="checkmark-circle" size={20} color="#6366F1" />
          )}
        </TouchableOpacity>

        {/* 分类列表 */}
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[
              styles.item,
              selectedId === cat.id && styles.itemSelected,
            ]}
            onPress={() => {
              onSelect(cat.id);
              onClose();
            }}
          >
            <View style={[styles.iconBox, { backgroundColor: cat.color + '20' }]}>
              <Ionicons
                name={cat.icon as any}
                size={20}
                color={cat.color}
              />
            </View>
            <Text style={styles.itemText}>{cat.name}</Text>
            {selectedId === cat.id && (
              <Ionicons name="checkmark-circle" size={20} color="#6366F1" />
            )}
          </TouchableOpacity>
        ))}

        {/* 新建分类按钮 */}
        <TouchableOpacity style={styles.addBtn} onPress={onCreateNew}>
          <Ionicons name="add-circle-outline" size={20} color="#6366F1" />
          <Text style={styles.addText}>新建分类</Text>
        </TouchableOpacity>
      </ScrollView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  list: {
    maxHeight: 360,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 4,
    borderRadius: 10,
    gap: 12,
  },
  itemSelected: {
    backgroundColor: '#EEF2FF',
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemText: {
    flex: 1,
    fontSize: 15,
    color: '#0F172A',
    fontWeight: '500',
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 14,
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  addText: {
    fontSize: 15,
    color: '#6366F1',
    fontWeight: '500',
  },
});
