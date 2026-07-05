import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { darkTheme } from '../../themes/darkTheme';

interface ProgressRingProps {
  progress: number; // 0..1
  size?: number;
  strokeWidth?: number;
  color?: string;
  value?: string;
  label?: string;
}

export const ProgressRing = ({
  progress,
  size = 120,
  strokeWidth = 10,
  color = darkTheme.colors.primary,
  value,
  label,
}: ProgressRingProps) => {
  const clamped = Math.min(Math.max(progress, 0), 1);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <View style={[styles.wrapper, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={darkTheme.colors.surfaceBright}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - clamped)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={styles.center}>
        {value !== undefined && <Text style={styles.value}>{value}</Text>}
        {label !== undefined && <Text style={styles.label}>{label}</Text>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {
    position: 'absolute',
    alignItems: 'center',
  },
  value: {
    fontSize: 22,
    fontWeight: '800',
    color: darkTheme.colors.textPrimary,
    letterSpacing: -0.5,
  },
  label: {
    fontSize: darkTheme.typography.caption.fontSize,
    color: darkTheme.colors.textSecondary,
    marginTop: 2,
  },
});
