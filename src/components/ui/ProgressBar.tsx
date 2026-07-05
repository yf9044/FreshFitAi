import { View, StyleSheet } from 'react-native';
import { darkTheme } from '../../themes/darkTheme';

interface ProgressBarProps {
  progress: number; // 0..1
  color?: string;
  height?: number;
}

export const ProgressBar = ({
  progress,
  color = darkTheme.colors.primary,
  height = 6,
}: ProgressBarProps) => {
  const clamped = Math.min(Math.max(progress, 0), 1);
  return (
    <View style={[styles.track, { height, borderRadius: height / 2 }]}>
      <View
        style={[
          styles.fill,
          {
            width: `${clamped * 100}%`,
            backgroundColor: color,
            borderRadius: height / 2,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    width: '100%',
    backgroundColor: darkTheme.colors.surfaceBright,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
});
