import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { darkTheme } from '../../themes/darkTheme';

interface ChipProps {
  label: string;
  color?: string;
  active?: boolean;
  onPress?: () => void;
}

export const Chip = ({ label, color = darkTheme.colors.primary, active = false, onPress }: ChipProps) => (
  <TouchableOpacity
    disabled={!onPress}
    onPress={onPress}
    activeOpacity={0.7}
    style={[
      styles.chip,
      { borderColor: active ? color : darkTheme.colors.borderLight },
      active && { backgroundColor: `${color}22` },
    ]}
  >
    <Text style={[styles.label, { color: active ? color : darkTheme.colors.textSecondary }]}>
      {label}
    </Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: darkTheme.spacing.md,
    paddingVertical: 6,
    borderRadius: darkTheme.borderRadius.pill,
    borderWidth: 1,
    backgroundColor: darkTheme.colors.surfaceVariant,
  },
  label: {
    fontSize: darkTheme.typography.caption.fontSize,
    fontWeight: '600',
  },
});
