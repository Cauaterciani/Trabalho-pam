import { View, Text } from "react-native";
import { theme } from "../theme";

export default function InfoBox({ text, alignLeft }) {
  return (
    <View style={{
      padding: 16,
      backgroundColor: "rgba(30,136,229,0.06)",
      borderRadius: 12,
      borderLeftWidth: 4,
      borderLeftColor: theme.colors.primary,
      marginVertical: 10,
      alignItems: alignLeft ? "flex-start" : "center",
      width: "100%",
    }}>
      <Text style={{
        color: theme.colors.text,
        fontSize: 16,
        lineHeight: 22,
        fontStyle: "italic",
        fontFamily: "sans-serif",
        textAlign: alignLeft ? "left" : "center",
      }}>
        {text}
      </Text>
    </View>
  );
}