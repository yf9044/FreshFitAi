import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface IconBadgeProps {
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  size?: number;
}

export const IconBadge = ({ icon, color, size = 40 }: IconBadgeProps) => (
  <View
    style={[
      styles.badge,
      {
        width: size,
        height: size,
        borderRadius: size * 0.32,
        backgroundColor: `${color}1F`,
      },
    ]}
  >
    <Ionicons name={icon} size={size * 0.5} color={color} />
  </View>
);

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
