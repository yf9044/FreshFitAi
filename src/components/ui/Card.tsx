import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { darkTheme } from '../../themes/darkTheme';

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  padding?: number;
  gradient?: readonly [string, string];
}

export const Card = ({ children, style, padding = darkTheme.spacing.lg, gradient }: CardProps) => {
  if (gradient) {
    return (
      <LinearGradient
        colors={[gradient[0], gradient[1]]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.card, { padding }, style]}
      >
        {children}
      </LinearGradient>
    );
  }

  return <View style={[styles.card, styles.solid, { padding }, style]}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    borderRadius: darkTheme.borderRadius.xl,
    borderWidth: 1,
    borderColor: darkTheme.colors.glassBorder,
    overflow: 'hidden',
  },
  solid: {
    backgroundColor: darkTheme.colors.surface,
  },
});
