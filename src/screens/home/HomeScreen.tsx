import { useMemo } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components/ui/Card';
import { PrimaryButton } from '../../components/ui/buttons/PrimaryButton';
import { ProgressRing } from '../../components/ui/ProgressRing';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { IconBadge } from '../../components/ui/IconBadge';
import { ScreenContainer } from '../../components/ui/ScreenContainer';
import { mockUser } from '../../mockData';
import { useAppStore } from '../../store/useAppStore';
import { darkTheme } from '../../themes/darkTheme';
import { daysUntilExpiry, formatExpiry } from '../../utils/dates';

const CALORIES_EATEN = 1240;
const CALORIES_TARGET = 2200;

const MACROS = [
  { label: 'Protein', current: 98, target: 150, unit: 'g', color: darkTheme.colors.primary },
  { label: 'Carbs', current: 180, target: 220, unit: 'g', color: darkTheme.colors.secondary },
  { label: 'Fat', current: 65, target: 70, unit: 'g', color: darkTheme.colors.accent },
];

const QUICK_STATS = [
  { label: 'Steps', value: '8,240', icon: 'footsteps' as const, color: darkTheme.colors.secondary },
  { label: 'Sleep', value: '7h 12m', icon: 'moon' as const, color: darkTheme.colors.purple },
  { label: 'Recovery', value: '85%', icon: 'heart' as const, color: darkTheme.colors.pink },
  { label: 'Water', value: '6 / 8', icon: 'water' as const, color: darkTheme.colors.secondary },
];

const HomeScreen = () => {
  const navigation = useNavigation();
  const fridgeItems = useAppStore((state) => state.fridgeItems);

  const expiringSoon = useMemo(
    () =>
      fridgeItems
        .filter((item) => daysUntilExpiry(item.expiryDate) <= 2)
        .sort((a, b) => daysUntilExpiry(a.expiryDate) - daysUntilExpiry(b.expiryDate))
        .slice(0, 3),
    [fridgeItems]
  );

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.greeting}>
            {greeting}, {mockUser.name.split(' ')[0]}
          </Text>
          <Text style={styles.subtitle}>Let&apos;s make today count</Text>
        </View>
        <TouchableOpacity activeOpacity={0.8}>
          <Image source={{ uri: mockUser.avatar }} style={styles.avatar} />
        </TouchableOpacity>
      </View>

      {/* Calories hero card */}
      <View style={styles.section}>
        <Card gradient={darkTheme.gradients.hero} style={styles.heroCard}>
          <View style={styles.heroLeft}>
            <ProgressRing
              progress={CALORIES_EATEN / CALORIES_TARGET}
              size={128}
              strokeWidth={11}
              color={darkTheme.colors.primary}
              value={`${CALORIES_TARGET - CALORIES_EATEN}`}
              label="kcal left"
            />
          </View>
          <View style={styles.heroRight}>
            {MACROS.map((macro) => (
              <View key={macro.label} style={styles.macroRow}>
                <View style={styles.macroLabels}>
                  <Text style={styles.macroName}>{macro.label}</Text>
                  <Text style={styles.macroValue}>
                    {macro.current}
                    <Text style={styles.macroTarget}>
                      {' '}
                      / {macro.target}
                      {macro.unit}
                    </Text>
                  </Text>
                </View>
                <ProgressBar progress={macro.current / macro.target} color={macro.color} />
              </View>
            ))}
          </View>
        </Card>
      </View>

      {/* Quick stats */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.statsScroll}
        contentContainerStyle={styles.statsRow}
      >
        {QUICK_STATS.map((stat) => (
          <Card key={stat.label} style={styles.statCard} padding={darkTheme.spacing.md}>
            <IconBadge icon={stat.icon} color={stat.color} size={36} />
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </Card>
        ))}
      </ScrollView>

      {/* Expiring soon */}
      <View style={styles.section}>
        <SectionHeader
          title="Expiring Soon"
          actionLabel="View all"
          onAction={() => navigation.navigate('Fridge' as never)}
        />
        {expiringSoon.length > 0 ? (
          <Card padding={0}>
            {expiringSoon.map((item, index) => (
              <View
                key={item.id}
                style={[styles.expiringItem, index > 0 && styles.expiringItemBorder]}
              >
                <IconBadge icon="leaf" color={darkTheme.colors.warning} size={36} />
                <View style={styles.expiringInfo}>
                  <Text style={styles.expiringName}>{item.name}</Text>
                  <Text style={styles.expiringMeta}>
                    {item.quantity} {item.unit}
                  </Text>
                </View>
                <View style={styles.expiryPill}>
                  <Text style={styles.expiryPillText}>{formatExpiry(item.expiryDate)}</Text>
                </View>
              </View>
            ))}
          </Card>
        ) : (
          <Card>
            <Text style={styles.emptyState}>No food expiring soon — nice work!</Text>
          </Card>
        )}
      </View>

      {/* AI suggestion */}
      <View style={styles.section}>
        <SectionHeader title="AI Suggestion" />
        <Card gradient={darkTheme.gradients.card}>
          <View style={styles.suggestionHeader}>
            <IconBadge icon="sparkles" color={darkTheme.colors.primary} size={40} />
            <View style={styles.suggestionHeaderText}>
              <Text style={styles.cardTitle}>High-Protein Chicken Stir Fry</Text>
              <Text style={styles.cardMeta}>Uses expiring chicken & broccoli · 25 min</Text>
            </View>
          </View>
          <Text style={styles.cardBody}>
            Reduce food waste while hitting your protein goals.
          </Text>
          <PrimaryButton
            title="Generate Meal Plan"
            icon="restaurant"
            onPress={() => navigation.navigate('Meals' as never)}
          />
        </Card>
      </View>

      {/* Suggested workout */}
      <View style={styles.section}>
        <SectionHeader title="Suggested Workout" />
        <Card gradient={darkTheme.gradients.card}>
          <View style={styles.suggestionHeader}>
            <IconBadge icon="barbell" color={darkTheme.colors.accent} size={40} />
            <View style={styles.suggestionHeaderText}>
              <Text style={styles.cardTitle}>20-Minute HIIT Session</Text>
              <Text style={styles.cardMeta}>Based on your recovery score</Text>
            </View>
          </View>
          <View style={styles.recoveryRow}>
            <Ionicons name="flash" size={14} color={darkTheme.colors.primary} />
            <Text style={styles.cardBodyInline}>85% recovery — perfect for high intensity</Text>
          </View>
          <PrimaryButton
            title="Start Workout"
            icon="play"
            onPress={() => navigation.navigate('Track' as never)}
          />
        </Card>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: darkTheme.spacing.xl,
    paddingBottom: darkTheme.spacing.lg,
  },
  headerText: {
    flex: 1,
  },
  greeting: {
    fontSize: darkTheme.typography.h2.fontSize,
    fontWeight: darkTheme.typography.h2.fontWeight,
    letterSpacing: darkTheme.typography.h2.letterSpacing,
    color: darkTheme.colors.textPrimary,
  },
  subtitle: {
    fontSize: darkTheme.typography.body2.fontSize,
    color: darkTheme.colors.textSecondary,
    marginTop: darkTheme.spacing.xs,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    borderColor: darkTheme.colors.primary,
  },
  section: {
    paddingHorizontal: darkTheme.spacing.xl,
    marginBottom: darkTheme.spacing.xxl,
  },
  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: darkTheme.spacing.xl,
  },
  heroLeft: {
    alignItems: 'center',
  },
  heroRight: {
    flex: 1,
    gap: darkTheme.spacing.md,
  },
  macroRow: {
    gap: 6,
  },
  macroLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  macroName: {
    fontSize: darkTheme.typography.body3.fontSize,
    fontWeight: '600',
    color: darkTheme.colors.textSecondary,
  },
  macroValue: {
    fontSize: darkTheme.typography.body3.fontSize,
    fontWeight: '700',
    color: darkTheme.colors.textPrimary,
  },
  macroTarget: {
    fontWeight: '400',
    color: darkTheme.colors.textDisabled,
  },
  statsScroll: {
    marginBottom: darkTheme.spacing.xxl,
  },
  statsRow: {
    paddingHorizontal: darkTheme.spacing.xl,
    gap: darkTheme.spacing.md,
  },
  statCard: {
    width: 108,
    alignItems: 'flex-start',
    gap: darkTheme.spacing.sm,
  },
  statValue: {
    fontSize: darkTheme.typography.h5.fontSize,
    fontWeight: '700',
    color: darkTheme.colors.textPrimary,
  },
  statLabel: {
    fontSize: darkTheme.typography.caption.fontSize,
    color: darkTheme.colors.textSecondary,
  },
  expiringItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: darkTheme.spacing.md,
    padding: darkTheme.spacing.lg,
  },
  expiringItemBorder: {
    borderTopWidth: 1,
    borderTopColor: darkTheme.colors.border,
  },
  expiringInfo: {
    flex: 1,
  },
  expiringName: {
    fontSize: darkTheme.typography.body2.fontSize,
    fontWeight: '600',
    color: darkTheme.colors.textPrimary,
  },
  expiringMeta: {
    fontSize: darkTheme.typography.body3.fontSize,
    color: darkTheme.colors.textSecondary,
    marginTop: 2,
  },
  expiryPill: {
    backgroundColor: 'rgba(250, 204, 21, 0.12)',
    paddingHorizontal: darkTheme.spacing.md,
    paddingVertical: 5,
    borderRadius: darkTheme.borderRadius.pill,
  },
  expiryPillText: {
    fontSize: darkTheme.typography.caption.fontSize,
    fontWeight: '600',
    color: darkTheme.colors.warning,
  },
  emptyState: {
    fontSize: darkTheme.typography.body2.fontSize,
    color: darkTheme.colors.textSecondary,
    textAlign: 'center',
  },
  suggestionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: darkTheme.spacing.md,
    marginBottom: darkTheme.spacing.md,
  },
  suggestionHeaderText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: darkTheme.typography.h5.fontSize,
    fontWeight: '700',
    color: darkTheme.colors.textPrimary,
  },
  cardMeta: {
    fontSize: darkTheme.typography.body3.fontSize,
    color: darkTheme.colors.textSecondary,
    marginTop: 2,
  },
  cardBody: {
    fontSize: darkTheme.typography.body3.fontSize,
    color: darkTheme.colors.textSecondary,
    marginBottom: darkTheme.spacing.lg,
  },
  recoveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: darkTheme.spacing.lg,
  },
  cardBodyInline: {
    fontSize: darkTheme.typography.body3.fontSize,
    color: darkTheme.colors.textSecondary,
  },
});

export default HomeScreen;
