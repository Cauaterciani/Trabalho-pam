import { Text } from "react-native";
import { theme } from "../theme";

export default function SectionTitle({ title, align }) {
  return (
    <Text style={{
      fontSize: 30,
      fontWeight: "bold",
      marginVertical: 20,
      color: theme.colors.primary,
      textAlign: align === "left" ? "left" : "center",
      textShadowColor: "rgba(30,136,229,0.12)",
      textShadowOffset: { width: 0, height: 0 },
      textShadowRadius: 6,
      fontFamily: "sans-serif",
      letterSpacing: 1,
    }}>
      {title}
    </Text>
  );
}