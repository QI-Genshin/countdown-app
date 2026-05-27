import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/ThemeContext';
import { useCategories } from '@/hooks/useCategories';
import { useCountdownStore } from '@/store/countdownStore';
import { CategoryCard } from '@/components/category/CategoryCard';
import { EmptyState } from '@/components/common/EmptyState';
import { Modal } from '@/components/common/Modal';
import { TextInput } from '@/components/common/TextInput';
import { Button } from '@/components/common/Button';
import { presetColors } from '@/theme';
import { ICON_OPTIONS } from '@/constants';

// 分类管理页
export default function CategoriesScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { categories, isLoading, loadAll, add, update, remove } =
    useCategories();
  const countdowns = useCountdownStore((s) => s.countdowns);

  const [showCreate, setShowCreate] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [formName, setFormName] = useState('');
  const [formColor, setFormColor] = useState('#6366F1');
  const [formIcon, setFormIcon] = useState('timer-outline');
  const [showIcons, setShowIcons] = useState(false);

  // 每次获得焦点刷新
  useFocusEffect(
    useCallback(() => {
      loadAll();
    }, [loadAll]),
  );

  // 每个分类的倒计时数量
  const getCount = (id: string) =>
    countdowns.filter((c) => c.categoryId === id).length;

  // 打开新建弹窗
  const openCreate = () => {
    setEditId(null);
    setFormName('');
    setFormColor('#6366F1');
    setFormIcon('timer-outline');
    setShowIcons(false);
    setShowCreate(true);
  };

  // 打开编辑弹窗
  const openEdit = (cat: (typeof categories)[number]) => {
    setEditId(cat.id);
    setFormName(cat.name);
    setFormColor(cat.color);
    setFormIcon(cat.icon);
    setShowIcons(false);
    setShowCreate(true);
  };

  // 保存分类
  const handleSave = async () => {
    if (!formName.trim()) return;
    if (editId) {
      await update(editId, { name: formName.trim(), color: formColor, icon: formIcon });
    } else {
      await add({ name: formName.trim(), color: formColor, icon: formIcon });
    }
    setShowCreate(false);
  };

  // 删除分类
  const handleDelete = async () => {
    if (editId) {
      await remove(editId);
      setShowCreate(false);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, backgroundColor: colors.background }]}>
      {/* 标题栏 */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <View style={styles.headerRow}>
          <Text style={[styles.title, { color: colors.text }]}>分类管理</Text>
          <TouchableOpacity
            style={[styles.addBtn, { backgroundColor: colors.primary }]}
            onPress={openCreate}
          >
            <Ionicons name="add" size={22} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* 分类网格 */}
      {categories.length === 0 ? (
        <EmptyState
          icon="📂"
          title="还没有分类"
          description="创建分类来更好地管理你的倒计时"
          action={<Button title="新建分类" variant="primary" onPress={openCreate} />}
        />
      ) : (
        <FlatList
          data={categories}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.row}
          renderItem={({ item }) => (
            <CategoryCard category={item} count={getCount(item.id)} />
          )}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* 新建/编辑分类弹窗 */}
      <Modal
        visible={showCreate}
        title={editId ? '编辑分类' : '新建分类'}
        onClose={() => setShowCreate(false)}
      >
        <View style={styles.form}>
          {/* 名称 */}
          <TextInput
            label="名称"
            placeholder="例如：生日、工作..."
            value={formName}
            onChangeText={setFormName}
            maxLength={20}
          />

          {/* 颜色 */}
          <View style={styles.field}>
            <Text style={styles.label}>颜色</Text>
            <View style={styles.colorRow}>
              {presetColors.map((c) => (
                <TouchableOpacity
                  key={c}
                  style={[
                    styles.colorDot,
                    { backgroundColor: c, borderWidth: formColor === c ? 3 : 0 },
                  ]}
                  onPress={() => setFormColor(c)}
                />
              ))}
            </View>
          </View>

          {/* 图标 */}
          <View style={styles.field}>
            <Text style={styles.label}>图标</Text>
            <TouchableOpacity
              style={styles.iconSelector}
              onPress={() => setShowIcons(!showIcons)}
            >
              <Ionicons name={formIcon as any} size={22} color={formColor} />
              <Text style={styles.iconName}>{formIcon}</Text>
              <Ionicons
                name={showIcons ? 'chevron-up' : 'chevron-down'}
                size={16}
                color="#94A3B8"
              />
            </TouchableOpacity>
            {showIcons && (
              <View style={styles.iconGrid}>
                {ICON_OPTIONS.map((ic) => (
                  <TouchableOpacity
                    key={ic}
                    style={[
                      styles.iconItem,
                      formIcon === ic && { backgroundColor: formColor + '20' },
                    ]}
                    onPress={() => {
                      setFormIcon(ic);
                      setShowIcons(false);
                    }}
                  >
                    <Ionicons
                      name={ic as any}
                      size={22}
                      color={formIcon === ic ? formColor : '#64748B'}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* 按钮 */}
          <View style={styles.formActions}>
            {editId && (
              <Button
                title="删除"
                variant="danger"
                onPress={handleDelete}
                style={styles.formBtn}
              />
            )}
            <Button
              title="保存"
              variant="primary"
              onPress={handleSave}
              style={styles.formBtn}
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
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  addBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  grid: {
    padding: 16,
    paddingBottom: 32,
  },
  row: {
    justifyContent: 'space-between',
  },
  form: {
    gap: 16,
  },
  field: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0F172A',
  },
  colorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  colorDot: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderColor: '#FFFFFF',
  },
  iconSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
  },
  iconName: {
    flex: 1,
    fontSize: 14,
    color: '#64748B',
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  iconItem: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  formBtn: {
    flex: 1,
  },
});
