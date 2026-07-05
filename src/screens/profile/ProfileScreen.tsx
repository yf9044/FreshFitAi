import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components/ui/Card';
import { PrimaryButton } from '../../components/ui/buttons/PrimaryButton';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { IconBadge } from '../../components/ui/IconBadge';
import { ScreenContainer } from '../../components/ui/ScreenContainer';
import { mockUser } from '../../mockData';
import { darkTheme } from '../../themes/darkTheme';

interface SettingsRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  label: string;
  onPress?: () => void;
  danger?: boolean;
}

const SettingsRow = ({ icon, color, label, onPress, danger = false }: SettingsRowProps) => (
  <TouchableOpacity style={styles.settingsRow} activeOpacity={0.7} onPress={onPress}>
    <IconBadge icon={icon} color={color} size={34} />
    <Text style={[styles.settingsLabel, danger && { color: darkTheme.colors.error }]}>
      {label}
    </Text>
    <Ionicons name="chevron-forward" size={16} color={darkTheme.colors.textDisabled} />
  </TouchableOpacity>
);

const ProfileScreen = () => {
  const navigation = useNavigation();

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
      </View>

      {/* User card */}
      <View style={styles.section}>
        <Card gradient={darkTheme.gradients.hero}>
          <View style={styles.userInfo}>
            <Image source={{ uri: mockUser.avatar }} style={styles.avatar} />
            <View style={styles.userDetails}>
              <Text style={styles.userName}>{mockUser.name}</Text>
              <Text style={styles.userEmail}>{mockUser.email}</Text>
            </View>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>Jan 2023</Text>
              <Text style={styles.statLabel}>Member since</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>3</Text>
              <Text style={styles.statLabel}>Active goals</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>5 days</Text>
              <Text style={styles.statLabel}>Streak</Text>
            </View>
          </View>
        </Card>
      </View>

      {/* Settings */}
      <View style={styles.section}>
        <SectionHeader title="Preferences" />
        <Card padding={darkTheme.spacing.sm}>
          <SettingsRow
            icon="color-palette"
            color={darkTheme.colors.purple}
            label="Theme & Appearance"
          />
          <SettingsRow
            icon="notifications"
            color={darkTheme.colors.accent}
            label="Notifications"
          />
          <SettingsRow
            icon="options"
            color={darkTheme.colors.secondary}
            label="Units & Measurements"
          />
          <SettingsRow
            icon="link"
            color={darkTheme.colors.primary}
            label="Connected Apps"
            onPress={() => navigation.navigate('ConnectedApps' as never)}
          />
        </Card>
      </View>

      <View style={styles.section}>
        <SectionHeader title="Data & Privacy" />
        <Card padding={darkTheme.spacing.sm}>
          <SettingsRow icon="download" color={darkTheme.colors.secondary} label="Export Data" />
          <SettingsRow icon="trash" color={darkTheme.colors.error} label="Delete Account" danger />
        </Card>
      </View>

      <View style={styles.section}>
        <SectionHeader title="Support" />
        <Card padding={darkTheme.spacing.sm}>
          <SettingsRow
            icon="help-buoy"
            color={darkTheme.colors.yellow}
            label="Help & Support"
          />
          <SettingsRow
            icon="information-circle"
            color={darkTheme.colors.textSecondary}
            label="About FreshFit AI"
          />
        </Card>
      </View>

      <View style={styles.section}>
        <PrimaryButton title="Sign Out" icon="log-out" variant="danger" onPress={() => {}} />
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
  section: {
    paddingHorizontal: darkTheme.spacing.xl,
    marginBottom: darkTheme.spacing.xxl,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: darkTheme.spacing.lg,
    marginBottom: darkTheme.spacing.xl,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: darkTheme.colors.primary,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: darkTheme.typography.h4.fontSize,
    fontWeight: '700',
    color: darkTheme.colors.textPrimary,
  },
  userEmail: {
    fontSize: darkTheme.typography.body3.fontSize,
    color: darkTheme.colors.textSecondary,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: darkTheme.colors.borderLight,
  },
  statValue: {
    fontSize: darkTheme.typography.body2.fontSize,
    fontWeight: '700',
    color: darkTheme.colors.textPrimary,
  },
  statLabel: {
    fontSize: darkTheme.typography.caption.fontSize,
    color: darkTheme.colors.textSecondary,
    marginTop: 2,
  },
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: darkTheme.spacing.md,
    padding: darkTheme.spacing.sm,
  },
  settingsLabel: {
    flex: 1,
    fontSize: darkTheme.typography.body2.fontSize,
    fontWeight: '500',
    color: darkTheme.colors.textPrimary,
  },
});

export default ProfileScreen;
