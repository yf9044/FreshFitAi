import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../../components/ui/Card';
import { ScreenContainer } from '../../components/ui/ScreenContainer';
import { mockConnectedApps } from '../../mockData';
import { darkTheme } from '../../themes/darkTheme';

const APP_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  'apple-health': 'logo-apple',
  'google-fit': 'logo-google',
  'samsung-health': 'watch',
  whoop: 'pulse',
  garmin: 'navigate',
  zepp: 'watch',
  myfitnesspal: 'restaurant',
};

const ConnectedAppsScreen = () => {
  const navigation = useNavigation();
  const [connectedIds, setConnectedIds] = useState<string[]>([]);

  const toggleConnection = (id: string) =>
    setConnectedIds((prev) =>
      prev.includes(id) ? prev.filter((appId) => appId !== id) : [...prev, id]
    );

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={20} color={darkTheme.colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>Connected Apps</Text>
      </View>

      <Text style={styles.description}>
        Connect your favorite health and fitness apps to sync data and get more personalized
        insights.
      </Text>

      <View style={styles.section}>
        <Card padding={darkTheme.spacing.sm}>
          {mockConnectedApps.map((app) => {
            const connected = connectedIds.includes(app.id);
            return (
              <View key={app.id} style={styles.appRow}>
                <View style={[styles.appIcon, { backgroundColor: `${app.color}33` }]}>
                  <Ionicons
                    name={APP_ICONS[app.id] ?? 'apps'}
                    size={20}
                    color={darkTheme.colors.textPrimary}
                  />
                </View>
                <View style={styles.appInfo}>
                  <Text style={styles.appName}>{app.name}</Text>
                  <Text
                    style={[
                      styles.appStatus,
                      connected && { color: darkTheme.colors.primary },
                    ]}
                  >
                    {connected ? 'Connected' : 'Not connected'}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => toggleConnection(app.id)}
                  activeOpacity={0.7}
                  style={[styles.connectButton, connected && styles.connectButtonActive]}
                >
                  <Text
                    style={[
                      styles.connectButtonText,
                      connected && { color: darkTheme.colors.textOnPrimary },
                    ]}
                  >
                    {connected ? 'Linked' : 'Connect'}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </Card>
      </View>

      <Text style={styles.footerText}>More integrations coming soon…</Text>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: darkTheme.spacing.md,
    paddingHorizontal: darkTheme.spacing.xl,
    paddingBottom: darkTheme.spacing.md,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: darkTheme.colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: darkTheme.typography.h2.fontSize,
    fontWeight: darkTheme.typography.h2.fontWeight,
    letterSpacing: darkTheme.typography.h2.letterSpacing,
    color: darkTheme.colors.textPrimary,
  },
  description: {
    fontSize: darkTheme.typography.body3.fontSize,
    color: darkTheme.colors.textSecondary,
    paddingHorizontal: darkTheme.spacing.xl,
    marginBottom: darkTheme.spacing.xl,
    lineHeight: 19,
  },
  section: {
    paddingHorizontal: darkTheme.spacing.xl,
    marginBottom: darkTheme.spacing.xl,
  },
  appRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: darkTheme.spacing.md,
    padding: darkTheme.spacing.sm,
  },
  appIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appInfo: {
    flex: 1,
  },
  appName: {
    fontSize: darkTheme.typography.body2.fontSize,
    fontWeight: '600',
    color: darkTheme.colors.textPrimary,
  },
  appStatus: {
    fontSize: darkTheme.typography.caption.fontSize,
    color: darkTheme.colors.textSecondary,
    marginTop: 2,
  },
  connectButton: {
    paddingHorizontal: darkTheme.spacing.lg,
    paddingVertical: 7,
    borderRadius: darkTheme.borderRadius.pill,
    borderWidth: 1,
    borderColor: darkTheme.colors.borderLight,
    backgroundColor: darkTheme.colors.surfaceVariant,
  },
  connectButtonActive: {
    backgroundColor: darkTheme.colors.primary,
    borderColor: darkTheme.colors.primary,
  },
  connectButtonText: {
    fontSize: darkTheme.typography.caption.fontSize,
    fontWeight: '700',
    color: darkTheme.colors.textPrimary,
  },
  footerText: {
    fontSize: darkTheme.typography.caption.fontSize,
    color: darkTheme.colors.textDisabled,
    textAlign: 'center',
  },
});

export default ConnectedAppsScreen;
