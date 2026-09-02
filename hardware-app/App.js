import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import DrawerNavigation from "./navigation/DrawerNavigation";
import { StatusBar } from "react-native";
import { theme } from "./theme";

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: theme.colors.background,
    card: theme.colors.surface,
    text: theme.colors.text,
    primary: theme.colors.primary,
  }
};

export default function App() {
  return (
    <NavigationContainer theme={navTheme}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
      <DrawerNavigation />
    </NavigationContainer>
  );
}