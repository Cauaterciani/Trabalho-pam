import { View, Image, Text, TouchableOpacity } from "react-native";
import { theme } from "../theme";

export default function DestinoCard({ item, onPress, alignLeft }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        alignItems: alignLeft ? "flex-start" : "center",
        marginBottom: theme.spacing.large,
        width: "100%",
      }}
    >
      <View
        style={{
          backgroundColor: theme.colors.surface,
          borderRadius: 16,
          padding: 20,
          width: "100%",
          maxWidth: 400,
          shadowColor: theme.colors.primary,
          shadowOpacity: 0.12,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 3 },
          elevation: 4,
          alignItems: alignLeft ? "flex-start" : "center",
          borderWidth: 1,
          borderColor: theme.colors.border,
        }}
      >
        <Image
          source={item.image}
          style={{
            width: "100%",
            height: 120,
            borderRadius: 8,
            marginBottom: 12,
          }}
          resizeMode="cover"
        />
        <Text
          style={{
            marginTop: 2,
            fontWeight: "bold",
            fontSize: 20,
            textAlign: "left",
            color: theme.colors.text,
            fontFamily: "sans-serif",
          }}
        >
          {item.name}
        </Text>
        <Text
          style={{
            marginTop: 6,
            fontSize: 14,
            color: theme.colors.primary,
            textAlign: "left",
            fontStyle: "italic",
            fontFamily: "sans-serif",
          }}
        >
          {item.shortDescription || "Toque para ver detalhes →"}
        </Text>
        {/* Indicador */}
        <View
          style={{
            width: 30,
            height: 2,
            backgroundColor: theme.colors.primary,
            marginTop: 10,
            borderRadius: 2,
            alignSelf: "flex-start",
          }}
        />
      </View>
    </TouchableOpacity>
  );
}