import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components/ui/Card';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { IconBadge } from '../../components/ui/IconBadge';
import { ScreenContainer } from '../../components/ui/ScreenContainer';
import { useAppStore } from '../../store/useAppStore';
import { darkTheme } from '../../themes/darkTheme';

const HABIT_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  dumbbell: 'barbell',
  water: 'water',
  food: 'restaurant',
  mindfulness: 'flower',
};

const WEEK_ACTIVITY = [
  { day: 'Mon', value: 0.9 },
  { day: 'Tue', value: 0.6 },
  { day: 'Wed', value: 1 },
  { day: 'Thu', value: 0.45 },
  { day: 'Fri', value: 0.75 },
  { day: 'Sat', value: 0.3 },
  { day: 'Sun', value: 0.55 },
];

const TrackScreen = () => {
  const { habits, toggleHabit, waterGlasses, waterTarget, addWaterGlass } = useAppStore();

  const metrics = [
    {
      label: 'Calories',
      value: '1,240',
      target: '/ 2,200 kcal',
      progress: 1240 / 2200,
      icon: 'flame' as const,
      color: darkTheme.colors.accent,
    },
    {
      label: 'Workout',
      value: '35 min',
      target: 'completed',
      progress: 1,
      icon: 'barbell' as const,
      color: darkTheme.colors.primary,
    },
    {
      label: 'Water',
      value: `${waterGlasses}`,
      target: `/ ${waterTarget} glasses`,
      progress: waterGlasses / waterTarget,
      icon: 'water' as const,
      color: darkTheme.colors.secondary,
    },
    {
      label: 'Weight',
      value: '72.5 kg',
      target: '-0.5 kg this week',
      progress: 0.8,
      icon: 'trending-down' as const,
      color: darkTheme.colors.purple,
    },
  ];

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.title}>Track</Text>
        <Text style={styles.subtitle}>Your progress today</Text>
      </View>

      {/* Metrics */}
      <View style={styles.section}>
        <SectionHeader title="Today's Metrics" />
        <View style={styles.metricsGrid}>
          {metrics.map((metric) => (
            <Card key={metric.label} style={styles.metricCard} padding={darkTheme.spacing.lg}>
              <View style={styles.metricTop}>
                <IconBadge icon={metric.icon} color={metric.color} size={34} />
                {metric.label === 'Water' && (
                  <TouchableOpacity
                    onPress={addWaterGlass}
                    style={styles.waterButton}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="add" size={16} color={darkTheme.colors.secondary} />
                  </TouchableOpacity>
                )}
              </View>
              <Text style={styles.metricValue}>
                {metric.value}
                <Text style={styles.metricTarget}> {metric.target}</Text>
              </Text>
              <Text style={styles.metricLabel}>{metric.label}</Text>
              <ProgressBar progress={metric.progress} color={metric.color} height={5} />
            </Card>
          ))}
        </View>
      </View>

      {/* Habits */}
      <View style={styles.section}>
        <SectionHeader title="Habits & Routines" actionLabel="Add" onAction={() => {}} />
        <Card padding={darkTheme.spacing.sm}>
          {habits.map((habit) => (
            <TouchableOpacity
              key={habit.id}
              style={styles.habitRow}
              activeOpacity={0.7}
              onPress={() => toggleHabit(habit.id)}
            >
              <IconBadge icon={HABIT_ICONS[habit.icon] ?? 'checkmark'} color={habit.color} />
              <View style={styles.habitInfo}>
                <Text style={styles.habitTitle}>{habit.title}</Text>
                <View style={styles.streakRow}>
                  <Ionicons name="flame" size={12} color={darkTheme.colors.accent} />
                  <Text style={styles.streakText}>
                    {habit.streak} day streak · best {habit.bestStreak}
                  </Text>
                </View>
              </View>
              <View
                style={[
                  styles.habitCheck,
                  habit.completedToday && styles.habitCheckDone,
                ]}
              >
                {habit.completedToday && (
                  <Ionicons name="checkmark" size={16} color={darkTheme.colors.textOnPrimary} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </Card>
      </View>

      {/* Weekly overview */}
      <View style={styles.section}>
        <SectionHeader title="Weekly Activity" />
        <Card>
          <View style={styles.chartRow}>
            {WEEK_ACTIVITY.map((entry) => (
              <View key={entry.day} style={styles.chartColumn}>
                <View style={styles.chartBarTrack}>
                  <View
                    style={[
                      styles.chartBarFill,
                      {
                        height: `${entry.value * 100}%`,
                        backgroundColor:
                          entry.value >= 0.7
                            ? darkTheme.colors.primary
                            : darkTheme.colors.surfaceBright,
                      },
                    ]}
                  />
                </View>
                <Text style={styles.chartLabel}>{entry.day}</Text>
              </View>
            ))}
          </View>
        </Card>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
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
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: darkTheme.spacing.md,
  },
  metricCard: {
    flexBasis: '47%',
    flexGrow: 1,
    gap: darkTheme.spacing.sm,
  },
  metricTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  waterButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricValue: {
    fontSize: darkTheme.typography.h4.fontSize,
    fontWeight: '800',
    color: darkTheme.colors.textPrimary,
  },
  metricTarget: {
    fontSize: darkTheme.typography.caption.fontSize,
    fontWeight: '500',
    color: darkTheme.colors.textSecondary,
  },
  metricLabel: {
    fontSize: darkTheme.typography.caption.fontSize,
    color: darkTheme.colors.textSecondary,
  },
  habitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: darkTheme.spacing.md,
    padding: darkTheme.spacing.sm,
  },
  habitInfo: {
    flex: 1,
  },
  habitTitle: {
    fontSize: darkTheme.typography.body2.fontSize,
    fontWeight: '600',
    color: darkTheme.colors.textPrimary,
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  streakText: {
    fontSize: darkTheme.typography.caption.fontSize,
    color: darkTheme.colors.textSecondary,
  },
  habitCheck: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: darkTheme.colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  habitCheckDone: {
    backgroundColor: darkTheme.colors.primary,
    borderColor: darkTheme.colors.primary,
  },
  chartRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  chartColumn: {
    alignItems: 'center',
    gap: darkTheme.spacing.sm,
    flex: 1,
  },
  chartBarTrack: {
    width: 26,
    height: 110,
    borderRadius: 13,
    backgroundColor: darkTheme.colors.backgroundLight,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  chartBarFill: {
    width: '100%',
    borderRadius: 13,
  },
  chartLabel: {
    fontSize: darkTheme.typography.caption.fontSize,
    color: darkTheme.colors.textSecondary,
  },
});

export default TrackScreen;
