import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TabNavigator } from './tabNavigator';
import ConnectedAppsScreen from '../screens/profile/ConnectedAppsScreen';

export type RootStackParamList = {
  Tabs: undefined;
  ConnectedApps: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={TabNavigator} />
      <Stack.Screen name="ConnectedApps" component={ConnectedAppsScreen} />
    </Stack.Navigator>
  );
};
