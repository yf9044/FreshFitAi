import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { darkTheme } from '../../themes/darkTheme';

interface ScreenContainerProps {
  children: React.ReactNode;
  scroll?: boolean;
}

export const ScreenContainer = ({ children, scroll = true }: ScreenContainerProps) => {
  const insets = useSafeAreaInsets();
  const paddingTop = insets.top + darkTheme.spacing.md;

  if (!scroll) {
    return <View style={[styles.container, { paddingTop }]}>{children}</View>;
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, { paddingTop }]}
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: darkTheme.colors.background,
  },
  content: {
    paddingBottom: 110,
  },
});
