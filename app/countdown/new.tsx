import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenHeader } from '@/components/common/ScreenHeader';
import { CountdownForm } from '@/components/countdown/CountdownForm';
import { Modal } from '@/components/common/Modal';
import { TextInput } from '@/components/common/TextInput';
import { Button } from '@/components/common/Button';
import { useCountdowns } from '@/hooks/useCountdowns';
import { useCategories } from '@/hooks/useCategories';
import { useTags } from '@/hooks/useTags';
import { setTagsForCountdown } from '@/db/tags';
import { presetColors } from '@/theme';
import type { CountdownInput } from '@/types';
import { Ionicons } from '@expo/vector-icons';

// 新建倒计时页 (modal)
export default function NewCountdownScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { add } = useCountdowns();
  const { categories, add: addCategory } = useCategories();
  const { tags: allTags, createTag } = useTags();

  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);

  // 内联新建分类
  const [showNewCat, setShowNewCat] = useState(false);
  const [catName, setCatName] = useState('');
  const [catColor, setCatColor] = useState('#6366F1');
  const [catIcon, setCatIcon] = useState('timer-outline');

  const handleSubmit = async (input: CountdownInput) => {
    const id = await add(input);
    await setTagsForCountdown(id, selectedTagIds);
    router.back();
  };

  const handleToggleTag = (tagId: string) => {
    setSelectedTagIds((prev) =>
      prev.includes(tagId)
        ? prev.filter((id) => id !== tagId)
        : [...prev, tagId],
    );
  };

  const handleCreateCategory = async () => {
    if (!catName.trim()) return;
    await addCategory({ name: catName.trim(), color: catColor, icon: catIcon });
    setShowNewCat(false);
    setCatName('');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScreenHeader title="新建倒计时" onBack={() => router.back()} />
      <CountdownForm
        categories={categories}
        onSubmit={handleSubmit}
        onCancel={() => router.back()}
        onCreateCategory={() => setShowNewCat(true)}
        allTags={allTags}
        selectedTagIds={selectedTagIds}
        onToggleTag={handleToggleTag}
        onCreateTag={createTag}
      />

      {/* 新建分类弹窗 */}
      <Modal
        visible={showNewCat}
        title="新建分类"
        onClose={() => setShowNewCat(false)}
      >
        <View style={styles.catForm}>
          <TextInput
            label="名称"
            placeholder="输入分类名称..."
            value={catName}
            onChangeText={setCatName}
            maxLength={20}
          />
          {/* 颜色选择 */}
          <View style={styles.field}>
            <Button
              title="创建"
              variant="primary"
              onPress={handleCreateCategory}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  catForm: {
    gap: 16,
  },
  field: {
    marginTop: 4,
  },
});
