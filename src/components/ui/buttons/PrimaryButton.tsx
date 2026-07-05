import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  StyleProp,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { darkTheme } from '../../../themes/darkTheme';

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  variant?: 'gradient' | 'ghost' | 'danger';
  size?: 'md' | 'sm';
  style?: StyleProp<ViewStyle>;
}

export const PrimaryButton = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  icon,
  variant = 'gradient',
  size = 'md',
  style,
}: PrimaryButtonProps) => {
  const inactive = disabled || loading;
  const textColor =
    variant === 'gradient'
      ? darkTheme.colors.textOnPrimary
      : variant === 'danger'
        ? darkTheme.colors.error
        : darkTheme.colors.textPrimary;

  const content = (
    <View style={styles.row}>
      {loading ? (
        <ActivityIndicator size="small" color={textColor} />
      ) : (
        icon && <Ionicons name={icon} size={size === 'sm' ? 15 : 18} color={textColor} />
      )}
      <Text
        style={[
          styles.label,
          size === 'sm' && styles.labelSm,
          { color: textColor },
        ]}
      >
        {title}
      </Text>
    </View>
  );

  const sizeStyle = size === 'sm' ? styles.containerSm : styles.containerMd;

  return (
    <TouchableOpacity
      onPress={inactive ? undefined : onPress}
      disabled={inactive}
      activeOpacity={0.8}
      style={[{ opacity: inactive ? 0.6 : 1 }, style]}
    >
      {variant === 'gradient' ? (
        <LinearGradient
          colors={[darkTheme.gradients.primary[0], darkTheme.gradients.primary[1]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.container, sizeStyle]}
        >
          {content}
        </LinearGradient>
      ) : (
        <View
          style={[
            styles.container,
            sizeStyle,
            styles.ghost,
            variant === 'danger' && styles.danger,
          ]}
        >
          {content}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: darkTheme.borderRadius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerMd: {
    paddingVertical: 14,
    paddingHorizontal: darkTheme.spacing.xxl,
  },
  containerSm: {
    paddingVertical: 9,
    paddingHorizontal: darkTheme.spacing.lg,
  },
  ghost: {
    backgroundColor: darkTheme.colors.surfaceVariant,
    borderWidth: 1,
    borderColor: darkTheme.colors.borderLight,
  },
  danger: {
    backgroundColor: 'rgba(248, 113, 113, 0.1)',
    borderColor: 'rgba(248, 113, 113, 0.35)',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: darkTheme.spacing.sm,
  },
  label: {
    fontSize: darkTheme.typography.button.fontSize,
    fontWeight: darkTheme.typography.button.fontWeight,
  },
  labelSm: {
    fontSize: 14,
  },
});
