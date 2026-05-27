import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Modal } from '@/components/common/Modal';
import { TextInput } from '@/components/common/TextInput';
import { Button } from '@/components/common/Button';
import { presetColors } from '@/theme';
import type { Tag } from '@/types';

interface TagPickerProps {
  visible: boolean;
  tags: Tag[];
  selectedTagIds: string[];
  onToggleTag: (tagId: string) => void;
  onCreateTag: (name: string, color?: string) => void;
  onClose: () => void;
}

// 标签选择器（底部弹出，支持多选 + 新建）
export function TagPicker({
  visible,
  tags,
  selectedTagIds,
  onToggleTag,
  onCreateTag,
  onClose,
}: TagPickerProps) {
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [newColor, setNewColor] = useState('#A78BFA');

  const handleCreate = async () => {
    if (!newName.trim()) return;
    await onCreateTag(newName.trim(), newColor);
    setNewName('');
    setNewColor('#A78BFA');
    setShowCreate(false);
  };

  return (
    <Modal visible={visible} title="标签管理" onClose={onClose}>
      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {/* 已有标签列表 */}
        {tags.map((tag) => {
          const selected = selectedTagIds.includes(tag.id);
          return (
            <TouchableOpacity
              key={tag.id}
              style={[styles.tagRow, selected && styles.tagRowSelected]}
              onPress={() => onToggleTag(tag.id)}
            >
              <View style={[styles.dot, { backgroundColor: tag.color }]} />
              <Text style={styles.tagName}>{tag.name}</Text>
              {selected && (
                <Ionicons name="checkmark-circle" size={20} color="#6366F1" />
              )}
            </TouchableOpacity>
          );
        })}

        {/* 空状态 */}
        {tags.length === 0 && (
          <Text style={styles.emptyText}>暂无标签，创建一个吧</Text>
        )}

        {/* 新建区域 */}
        {showCreate ? (
          <View style={styles.createArea}>
            <TextInput
              label="标签名称"
              placeholder="输入标签名..."
              value={newName}
              onChangeText={setNewName}
              maxLength={10}
            />
            {/* 颜色选择 */}
            <View style={styles.colorRow}>
              {presetColors.slice(0, 8).map((c) => (
                <TouchableOpacity
                  key={c}
                  style={[
                    styles.colorDot,
                    { backgroundColor: c, borderWidth: newColor === c ? 3 : 0 },
                  ]}
                  onPress={() => setNewColor(c)}
                />
              ))}
            </View>
            <View style={styles.createActions}>
              <Button
                title="取消"
                variant="ghost"
                size="sm"
                onPress={() => setShowCreate(false)}
              />
              <Button
                title="创建"
                variant="primary"
                size="sm"
                onPress={handleCreate}
              />
            </View>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => setShowCreate(true)}
          >
            <Ionicons name="add-circle-outline" size={20} color="#6366F1" />
            <Text style={styles.addText}>新建标签</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  list: {
    maxHeight: 400,
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 4,
    borderRadius: 10,
    gap: 10,
  },
  tagRowSelected: {
    backgroundColor: '#EEF2FF',
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  tagName: {
    flex: 1,
    fontSize: 15,
    color: '#0F172A',
    fontWeight: '500',
  },
  emptyText: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    paddingVertical: 20,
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
  createArea: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    gap: 12,
  },
  colorRow: {
    flexDirection: 'row',
    gap: 10,
  },
  colorDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderColor: '#FFFFFF',
  },
  createActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
});
