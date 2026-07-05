import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/home/HomeScreen';
import FridgeScreen from '../screens/fridge/FridgeScreen';
import MealsScreen from '../screens/meals/MealsScreen';
import TrackScreen from '../screens/track/TrackScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import { darkTheme } from '../themes/darkTheme';

const Tab = createBottomTabNavigator();

type IconName = keyof typeof Ionicons.glyphMap;

const TAB_ICONS: Record<string, { active: IconName; inactive: IconName }> = {
  Home: { active: 'home', inactive: 'home-outline' },
  Fridge: { active: 'basket', inactive: 'basket-outline' },
  Meals: { active: 'restaurant', inactive: 'restaurant-outline' },
  Track: { active: 'pulse', inactive: 'pulse-outline' },
  Profile: { active: 'person', inactive: 'person-outline' },
};

export const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: darkTheme.colors.primary,
        tabBarInactiveTintColor: darkTheme.colors.textDisabled,
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: 'rgba(13, 18, 24, 0.96)',
          borderTopWidth: 1,
          borderTopColor: darkTheme.colors.border,
          height: Platform.OS === 'ios' ? 88 : 68,
          paddingTop: 8,
          paddingBottom: Platform.OS === 'ios' ? 28 : 10,
          elevation: 0,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
        tabBarIcon: ({ color, size, focused }) => {
          const icons = TAB_ICONS[route.name] ?? TAB_ICONS.Home;
          return (
            <Ionicons name={focused ? icons.active : icons.inactive} color={color} size={size} />
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Fridge" component={FridgeScreen} />
      <Tab.Screen name="Meals" component={MealsScreen} />
      <Tab.Screen name="Track" component={TrackScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};
