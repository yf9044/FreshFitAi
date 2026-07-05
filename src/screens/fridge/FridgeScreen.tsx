import { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components/ui/Card';
import { PrimaryButton } from '../../components/ui/buttons/PrimaryButton';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { IconBadge } from '../../components/ui/IconBadge';
import { Chip } from '../../components/ui/Chip';
import { ScreenContainer } from '../../components/ui/ScreenContainer';
import { useAppStore } from '../../store/useAppStore';
import { darkTheme } from '../../themes/darkTheme';
import { FoodItem } from '../../types';
import { daysUntilExpiry, formatExpiry } from '../../utils/dates';

const CATEGORY_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  protein: 'fish',
  vegetables: 'leaf',
  dairy: 'egg',
  grains: 'nutrition',
  fruits: 'nutrition',
  snacks: 'fast-food',
};

const CATEGORY_COLORS: Record<string, string> = {
  protein: darkTheme.colors.pink,
  vegetables: darkTheme.colors.primary,
  dairy: darkTheme.colors.yellow,
  grains: darkTheme.colors.accent,
  fruits: darkTheme.colors.purple,
  snacks: darkTheme.colors.secondary,
};

const CATEGORIES = ['protein', 'vegetables', 'dairy', 'grains', 'snacks'];

const expiryStyle = (days: number) => {
  if (days <= 0) return { color: darkTheme.colors.error, bg: 'rgba(248, 113, 113, 0.12)' };
  if (days <= 2) return { color: darkTheme.colors.warning, bg: 'rgba(250, 204, 21, 0.12)' };
  return { color: darkTheme.colors.primary, bg: 'rgba(52, 211, 153, 0.12)' };
};

const FridgeItemRow = ({
  item,
  onDelete,
}: {
  item: FoodItem;
  onDelete: (id: string) => void;
}) => {
  const days = daysUntilExpiry(item.expiryDate);
  const badge = expiryStyle(days);
  return (
    <View style={styles.itemRow}>
      <IconBadge
        icon={CATEGORY_ICONS[item.category] ?? 'cube'}
        color={CATEGORY_COLORS[item.category] ?? darkTheme.colors.secondary}
      />
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemMeta}>
          {item.quantity} {item.unit} · {item.category}
        </Text>
      </View>
      <View style={[styles.expiryPill, { backgroundColor: badge.bg }]}>
        <Text style={[styles.expiryPillText, { color: badge.color }]}>
          {formatExpiry(item.expiryDate)}
        </Text>
      </View>
      <TouchableOpacity
        onPress={() => onDelete(item.id)}
        style={styles.deleteButton}
        activeOpacity={0.7}
      >
        <Ionicons name="trash-outline" size={18} color={darkTheme.colors.textDisabled} />
      </TouchableOpacity>
    </View>
  );
};

const FridgeScreen = () => {
  const { fridgeItems, addFridgeItem, removeFridgeItem } = useAppStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [unit, setUnit] = useState('pieces');
  const [category, setCategory] = useState('vegetables');
  const [expiryDays, setExpiryDays] = useState('3');

  const { useFirst, expiringSoon, fresh } = useMemo(() => {
    const sorted = [...fridgeItems].sort(
      (a, b) => daysUntilExpiry(a.expiryDate) - daysUntilExpiry(b.expiryDate)
    );
    return {
      useFirst: sorted.filter((item) => daysUntilExpiry(item.expiryDate) <= 0),
      expiringSoon: sorted.filter((item) => {
        const days = daysUntilExpiry(item.expiryDate);
        return days > 0 && days <= 2;
      }),
      fresh: sorted.filter((item) => daysUntilExpiry(item.expiryDate) > 2),
    };
  }, [fridgeItems]);

  const resetForm = () => {
    setName('');
    setQuantity('1');
    setUnit('pieces');
    setCategory('vegetables');
    setExpiryDays('3');
  };

  const handleAdd = () => {
    if (!name.trim()) return;
    const days = Number(expiryDays) || 3;
    addFridgeItem({
      name: name.trim(),
      quantity: Number(quantity) || 1,
      unit: unit.trim() || 'pieces',
      category,
      expiryDate: new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString(),
    });
    resetForm();
    setModalVisible(false);
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>My Fridge</Text>
          <Text style={styles.subtitle}>{fridgeItems.length} items tracked</Text>
        </View>
        <PrimaryButton title="Add" icon="add" size="sm" onPress={() => setModalVisible(true)} />
      </View>

      {useFirst.length > 0 && (
        <View style={styles.section}>
          <SectionHeader title="Use First" />
          <Card padding={darkTheme.spacing.sm}>
            {useFirst.map((item) => (
              <FridgeItemRow key={item.id} item={item} onDelete={removeFridgeItem} />
            ))}
          </Card>
        </View>
      )}

      <View style={styles.section}>
        <SectionHeader title="Expiring Soon" />
        {expiringSoon.length > 0 ? (
          <Card padding={darkTheme.spacing.sm}>
            {expiringSoon.map((item) => (
              <FridgeItemRow key={item.id} item={item} onDelete={removeFridgeItem} />
            ))}
          </Card>
        ) : (
          <Card>
            <Text style={styles.emptyState}>Nothing expiring soon 🎉</Text>
          </Card>
        )}
      </View>

      <View style={styles.section}>
        <SectionHeader title="Fresh" />
        {fresh.length > 0 ? (
          <Card padding={darkTheme.spacing.sm}>
            {fresh.map((item) => (
              <FridgeItemRow key={item.id} item={item} onDelete={removeFridgeItem} />
            ))}
          </Card>
        ) : (
          <Card style={styles.emptyCard}>
            <Text style={styles.emptyState}>Your fridge is empty</Text>
            <PrimaryButton title="Add First Item" icon="add" onPress={() => setModalVisible(true)} />
          </Card>
        )}
      </View>

      {/* Add item modal */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalBackground}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Item</Text>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={styles.modalClose}
                activeOpacity={0.7}
              >
                <Ionicons name="close" size={20} color={darkTheme.colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <Text style={styles.formLabel}>Item name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="e.g. Chicken Breast"
              placeholderTextColor={darkTheme.colors.inputPlaceholder}
            />

            <View style={styles.formRow}>
              <View style={styles.formCol}>
                <Text style={styles.formLabel}>Quantity</Text>
                <TextInput
                  style={styles.input}
                  value={quantity}
                  onChangeText={setQuantity}
                  keyboardType="numeric"
                  placeholder="1"
                  placeholderTextColor={darkTheme.colors.inputPlaceholder}
                />
              </View>
              <View style={styles.formCol}>
                <Text style={styles.formLabel}>Unit</Text>
                <TextInput
                  style={styles.input}
                  value={unit}
                  onChangeText={setUnit}
                  placeholder="pieces"
                  placeholderTextColor={darkTheme.colors.inputPlaceholder}
                />
              </View>
              <View style={styles.formCol}>
                <Text style={styles.formLabel}>Expires in (days)</Text>
                <TextInput
                  style={styles.input}
                  value={expiryDays}
                  onChangeText={setExpiryDays}
                  keyboardType="numeric"
                  placeholder="3"
                  placeholderTextColor={darkTheme.colors.inputPlaceholder}
                />
              </View>
            </View>

            <Text style={styles.formLabel}>Category</Text>
            <View style={styles.chipRow}>
              {CATEGORIES.map((cat) => (
                <Chip
                  key={cat}
                  label={cat}
                  color={CATEGORY_COLORS[cat]}
                  active={category === cat}
                  onPress={() => setCategory(cat)}
                />
              ))}
            </View>

            <PrimaryButton
              title="Add to Fridge"
              icon="checkmark"
              onPress={handleAdd}
              disabled={!name.trim()}
              style={styles.modalSubmit}
            />
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: darkTheme.spacing.xl,
    paddingBottom: darkTheme.spacing.lg,
  },
  title: {
    fontSize: darkTheme.typography.h2.fontSize,
    fontWeight: darkTheme.typography.h2.fontWeight,
    letterSpacing: darkTheme.typography.h2.letterSpacing,
    color: darkTheme.colors.textPrimary,
  },
  subtitle: {
    fontSize: darkTheme.typography.body3.fontSize,
    color: darkTheme.colors.textSecondary,
    marginTop: 2,
  },
  section: {
    paddingHorizontal: darkTheme.spacing.xl,
    marginBottom: darkTheme.spacing.xxl,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: darkTheme.spacing.md,
    padding: darkTheme.spacing.sm,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: darkTheme.typography.body2.fontSize,
    fontWeight: '600',
    color: darkTheme.colors.textPrimary,
  },
  itemMeta: {
    fontSize: darkTheme.typography.body3.fontSize,
    color: darkTheme.colors.textSecondary,
    marginTop: 2,
    textTransform: 'capitalize',
  },
  expiryPill: {
    paddingHorizontal: darkTheme.spacing.md,
    paddingVertical: 5,
    borderRadius: darkTheme.borderRadius.pill,
  },
  expiryPillText: {
    fontSize: darkTheme.typography.caption.fontSize,
    fontWeight: '600',
  },
  deleteButton: {
    padding: darkTheme.spacing.xs,
  },
  emptyState: {
    fontSize: darkTheme.typography.body2.fontSize,
    color: darkTheme.colors.textSecondary,
    textAlign: 'center',
  },
  emptyCard: {
    alignItems: 'center',
    gap: darkTheme.spacing.lg,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: darkTheme.colors.surface,
    borderTopLeftRadius: darkTheme.borderRadius.xl,
    borderTopRightRadius: darkTheme.borderRadius.xl,
    padding: darkTheme.spacing.xl,
    paddingBottom: darkTheme.spacing.xxxl,
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: darkTheme.colors.surfaceBright,
    alignSelf: 'center',
    marginBottom: darkTheme.spacing.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: darkTheme.spacing.lg,
  },
  modalTitle: {
    fontSize: darkTheme.typography.h3.fontSize,
    fontWeight: darkTheme.typography.h3.fontWeight,
    color: darkTheme.colors.textPrimary,
  },
  modalClose: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: darkTheme.colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formLabel: {
    fontSize: darkTheme.typography.caption.fontSize,
    fontWeight: '600',
    color: darkTheme.colors.textSecondary,
    marginBottom: darkTheme.spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  input: {
    backgroundColor: darkTheme.colors.inputBackground,
    borderWidth: 1,
    borderColor: darkTheme.colors.border,
    borderRadius: darkTheme.borderRadius.md,
    paddingHorizontal: darkTheme.spacing.md,
    paddingVertical: 11,
    color: darkTheme.colors.inputText,
    fontSize: darkTheme.typography.body2.fontSize,
    marginBottom: darkTheme.spacing.lg,
  },
  formRow: {
    flexDirection: 'row',
    gap: darkTheme.spacing.md,
  },
  formCol: {
    flex: 1,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: darkTheme.spacing.sm,
    marginBottom: darkTheme.spacing.xl,
  },
  modalSubmit: {
    marginTop: darkTheme.spacing.sm,
  },
});

export default FridgeScreen;
