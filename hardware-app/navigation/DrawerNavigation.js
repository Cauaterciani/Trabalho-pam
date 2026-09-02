/* Drawer navigation (optional)
   To enable Drawer navigation you must have the native dependencies installed.
   Use Expo-managed commands to install compatible versions:

   PowerShell:
   npx expo install react-native-gesture-handler@~2.28.0 react-native-reanimated react-native-screens react-native-safe-area-context
   npm install @react-navigation/drawer

   After installing, restart the bundler:
   npx expo start -c
*/

import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigation from './TabNavigation';
import TutorialScreen from '../screens/TutorialScreen';
import AboutScreen from '../screens/AboutScreen';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';

const Drawer = createDrawerNavigator();

export default function DrawerNavigation() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: theme.colors.primary,
        drawerInactiveTintColor: theme.colors.muted,
        drawerStyle: {
          backgroundColor: theme.colors.surface,
        },
        drawerLabelStyle: {
          fontFamily: 'sans-serif',
          fontSize: 16,
          textAlign: 'left',
        },
      }}
    >
      <Drawer.Screen
        name="Destinos"
        component={TabNavigation}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="earth" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Guia de Viagem"
        component={TutorialScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="book" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Sobre Nós"
        component={AboutScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="people" size={size} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}
