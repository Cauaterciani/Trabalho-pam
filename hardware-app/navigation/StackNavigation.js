import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import DetailScreen from "../screens/DetailScreen";
import { theme } from "../theme";

const Stack = createNativeStackNavigator();

export default function StackNavigation() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerTintColor: theme.colors.text,
        headerTitleStyle: {
          fontWeight: "bold",
          fontSize: 20,
        },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          // hide native header because we render a custom Header in the screen
          headerShown: false,
          title: "Destinos Brasil",
          headerTitleStyle: {
            fontWeight: "bold",
            fontSize: 24,
            color: theme.colors.primary,
            fontFamily: "monospace",
          },
        }}
      />
      <Stack.Screen 
        name="Detalhes" 
        component={DetailScreen}
        options={{
          title: "Detalhes do Destino",
          headerStyle: {
            backgroundColor: theme.colors.surface,
          },
          headerTintColor: theme.colors.text,
        }}
      />
    </Stack.Navigator>
  );
}