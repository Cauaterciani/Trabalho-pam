import { View, Text } from "react-native";
import { theme } from "../theme";

export default function Footer({ alignLeft }) {
  return (
    <View style={{
      marginTop: 40,
      marginBottom: 20,
      alignItems: alignLeft ? "flex-start" : "center",
      padding: 20,
      borderTopWidth: 1,
      borderTopColor: theme.colors.border,
      width: "100%",
    }}>
      <Text style={{
        color: theme.colors.muted,
        fontSize: 14,
        letterSpacing: 2,
        fontFamily: "sans-serif",
        textAlign: "left",
      }}>
        Destinos Brasil © 2025
      </Text>
      <Text style={{
        color: theme.colors.primary,
        fontSize: 12,
        marginTop: 5,
        fontFamily: "sans-serif",
        textAlign: "left",
      }}>
        VIAGEM & AVENTURA
      </Text>
    </View>
  );
}