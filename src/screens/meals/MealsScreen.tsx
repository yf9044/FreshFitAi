import { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components/ui/Card';
import { PrimaryButton } from '../../components/ui/buttons/PrimaryButton';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Chip } from '../../components/ui/Chip';
import { ScreenContainer } from '../../components/ui/ScreenContainer';
import { mockMealSuggestions } from '../../mockData';
import { useAppStore } from '../../store/useAppStore';
import { darkTheme } from '../../themes/darkTheme';
import { MealSuggestion } from '../../types';

const MacroPill = ({ label, value, color }: { label: string; value: string; color: string }) => (
  <View style={styles.macroPill}>
    <View style={[styles.macroDot, { backgroundColor: color }]} />
    <Text style={styles.macroPillValue}>{value}</Text>
    <Text style={styles.macroPillLabel}>{label}</Text>
  </View>
);

const MealsScreen = () => {
  const fridgeItems = useAppStore((state) => state.fridgeItems);
  const [selectedMeal, setSelectedMeal] = useState<MealSuggestion | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateMeals = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 1500);
  };

  const ingredientName = (foodId: string) =>
    fridgeItems.find((item) => item.id === foodId)?.name ?? 'Pantry item';

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Meals</Text>
          <Text style={styles.subtitle}>AI recipes from your fridge</Text>
        </View>
        <PrimaryButton
          title="Generate"
          icon="sparkles"
          size="sm"
          loading={isGenerating}
          onPress={handleGenerateMeals}
        />
      </View>

      {isGenerating ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={darkTheme.colors.primary} />
          <Text style={styles.loadingText}>Cooking up personalized suggestions…</Text>
        </View>
      ) : (
        <View style={styles.section}>
          <SectionHeader title="Meals from Your Fridge" />
          {mockMealSuggestions.map((meal) => (
            <TouchableOpacity key={meal.id} activeOpacity={0.85} onPress={() => setSelectedMeal(meal)}>
              <Card padding={0} style={styles.mealCard}>
                <Image source={{ uri: meal.imageUrl }} style={styles.mealImage} />
                <View style={styles.mealContent}>
                  <Text style={styles.mealTitle}>{meal.title}</Text>
                  <View style={styles.mealMetaRow}>
                    <Ionicons name="time-outline" size={13} color={darkTheme.colors.textSecondary} />
                    <Text style={styles.mealMetaText}>{meal.prepTime + meal.cookTime} min</Text>
                    <Ionicons name="people-outline" size={13} color={darkTheme.colors.textSecondary} />
                    <Text style={styles.mealMetaText}>{meal.servings} servings</Text>
                    <Ionicons name="flame-outline" size={13} color={darkTheme.colors.accent} />
                    <Text style={styles.mealMetaText}>{meal.nutrition.calories} kcal</Text>
                  </View>
                  <View style={styles.tagRow}>
                    {meal.tags.map((tag) => (
                      <Chip key={tag} label={tag} active color={darkTheme.colors.primary} />
                    ))}
                  </View>
                </View>
              </Card>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Meal detail modal */}
      <Modal visible={selectedMeal !== null} transparent animationType="slide">
        {selectedMeal && (
          <View style={styles.modalBackground}>
            <View style={styles.modalContent}>
              <Image source={{ uri: selectedMeal.imageUrl }} style={styles.detailImage} />
              <TouchableOpacity
                onPress={() => setSelectedMeal(null)}
                style={styles.modalClose}
                activeOpacity={0.7}
              >
                <Ionicons name="close" size={20} color={darkTheme.colors.textPrimary} />
              </TouchableOpacity>
              <ScrollView
                style={styles.detailScroll}
                contentContainerStyle={styles.detailBody}
                showsVerticalScrollIndicator={false}
              >
                <Text style={styles.detailTitle}>{selectedMeal.title}</Text>
                <View style={styles.mealMetaRow}>
                  <Ionicons name="time-outline" size={13} color={darkTheme.colors.textSecondary} />
                  <Text style={styles.mealMetaText}>
                    Prep {selectedMeal.prepTime} min · Cook {selectedMeal.cookTime} min
                  </Text>
                  <Ionicons name="people-outline" size={13} color={darkTheme.colors.textSecondary} />
                  <Text style={styles.mealMetaText}>{selectedMeal.servings} servings</Text>
                </View>

                <View style={styles.macroRow}>
                  <MacroPill
                    label="kcal"
                    value={`${selectedMeal.nutrition.calories}`}
                    color={darkTheme.colors.accent}
                  />
                  <MacroPill
                    label="protein"
                    value={`${selectedMeal.nutrition.protein}g`}
                    color={darkTheme.colors.primary}
                  />
                  <MacroPill
                    label="carbs"
                    value={`${selectedMeal.nutrition.carbs}g`}
                    color={darkTheme.colors.secondary}
                  />
                  <MacroPill
                    label="fat"
                    value={`${selectedMeal.nutrition.fat}g`}
                    color={darkTheme.colors.yellow}
                  />
                </View>

                <Text style={styles.detailSectionTitle}>Ingredients</Text>
                {selectedMeal.ingredients.map((ing, index) => (
                  <View key={index} style={styles.ingredientRow}>
                    <Ionicons
                      name="checkmark-circle"
                      size={16}
                      color={darkTheme.colors.primary}
                    />
                    <Text style={styles.ingredientName}>{ingredientName(ing.foodId)}</Text>
                    <Text style={styles.ingredientQty}>
                      {ing.quantity} {ing.unit}
                    </Text>
                  </View>
                ))}

                <Text style={styles.detailSectionTitle}>Instructions</Text>
                {selectedMeal.instructions.map((step, index) => (
                  <View key={index} style={styles.instructionRow}>
                    <View style={styles.stepBadge}>
                      <Text style={styles.stepBadgeText}>{index + 1}</Text>
                    </View>
                    <Text style={styles.instructionText}>{step}</Text>
                  </View>
                ))}

                <PrimaryButton
                  title="Add to Meal Plan"
                  icon="add-circle"
                  onPress={() => setSelectedMeal(null)}
                  style={styles.detailCta}
                />
              </ScrollView>
            </View>
          </View>
        )}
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
  },
  mealCard: {
    marginBottom: darkTheme.spacing.lg,
  },
  mealImage: {
    width: '100%',
    height: 150,
    backgroundColor: darkTheme.colors.surfaceVariant,
  },
  mealContent: {
    padding: darkTheme.spacing.lg,
  },
  mealTitle: {
    fontSize: darkTheme.typography.h5.fontSize,
    fontWeight: '700',
    color: darkTheme.colors.textPrimary,
    marginBottom: darkTheme.spacing.sm,
  },
  mealMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flexWrap: 'wrap',
    marginBottom: darkTheme.spacing.md,
  },
  mealMetaText: {
    fontSize: darkTheme.typography.body3.fontSize,
    color: darkTheme.colors.textSecondary,
    marginRight: darkTheme.spacing.sm,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: darkTheme.spacing.sm,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 80,
    gap: darkTheme.spacing.lg,
  },
  loadingText: {
    fontSize: darkTheme.typography.body2.fontSize,
    color: darkTheme.colors.textSecondary,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    height: '88%',
    backgroundColor: darkTheme.colors.surface,
    borderTopLeftRadius: darkTheme.borderRadius.xl,
    borderTopRightRadius: darkTheme.borderRadius.xl,
    overflow: 'hidden',
  },
  detailImage: {
    width: '100%',
    height: 210,
    backgroundColor: darkTheme.colors.surfaceVariant,
  },
  modalClose: {
    position: 'absolute',
    top: darkTheme.spacing.lg,
    right: darkTheme.spacing.lg,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(10, 14, 19, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailScroll: {
    flex: 1,
  },
  detailBody: {
    padding: darkTheme.spacing.xl,
    paddingBottom: darkTheme.spacing.xxxl,
  },
  detailTitle: {
    fontSize: darkTheme.typography.h3.fontSize,
    fontWeight: darkTheme.typography.h3.fontWeight,
    color: darkTheme.colors.textPrimary,
    marginBottom: darkTheme.spacing.sm,
  },
  macroRow: {
    flexDirection: 'row',
    gap: darkTheme.spacing.sm,
    marginBottom: darkTheme.spacing.lg,
  },
  macroPill: {
    flex: 1,
    backgroundColor: darkTheme.colors.surfaceVariant,
    borderRadius: darkTheme.borderRadius.md,
    paddingVertical: darkTheme.spacing.md,
    alignItems: 'center',
    gap: 3,
  },
  macroDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  macroPillValue: {
    fontSize: darkTheme.typography.body2.fontSize,
    fontWeight: '700',
    color: darkTheme.colors.textPrimary,
  },
  macroPillLabel: {
    fontSize: darkTheme.typography.caption.fontSize,
    color: darkTheme.colors.textSecondary,
  },
  detailSectionTitle: {
    fontSize: darkTheme.typography.h5.fontSize,
    fontWeight: '700',
    color: darkTheme.colors.textPrimary,
    marginTop: darkTheme.spacing.lg,
    marginBottom: darkTheme.spacing.md,
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: darkTheme.spacing.sm,
    paddingVertical: 6,
  },
  ingredientName: {
    flex: 1,
    fontSize: darkTheme.typography.body2.fontSize,
    color: darkTheme.colors.textPrimary,
  },
  ingredientQty: {
    fontSize: darkTheme.typography.body3.fontSize,
    color: darkTheme.colors.textSecondary,
  },
  instructionRow: {
    flexDirection: 'row',
    gap: darkTheme.spacing.md,
    marginBottom: darkTheme.spacing.md,
  },
  stepBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(52, 211, 153, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBadgeText: {
    fontSize: darkTheme.typography.caption.fontSize,
    fontWeight: '700',
    color: darkTheme.colors.primary,
  },
  instructionText: {
    flex: 1,
    fontSize: darkTheme.typography.body2.fontSize,
    color: darkTheme.colors.textSecondary,
    lineHeight: 21,
  },
  detailCta: {
    marginTop: darkTheme.spacing.xl,
  },
});

export default MealsScreen;
