import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { Tag } from '@/types';

interface TagBadgeProps {
  tag: Tag;
  onRemove?: (id: string) => void;
}

// 标签徽章
export function TagBadge({ tag, onRemove }: TagBadgeProps) {
  return (
    <View style={[styles.badge, { backgroundColor: tag.color + '20' }]}>
      <Text style={[styles.text, { color: tag.color }]}>{tag.name}</Text>
      {onRemove && (
        <TouchableOpacity onPress={() => onRemove(tag.id)} hitSlop={6}>
          <Ionicons name="close-circle" size={16} color={tag.color} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  text: {
    fontSize: 13,
    fontWeight: '500',
  },
});
