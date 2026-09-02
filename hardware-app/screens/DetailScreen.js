import { View, Text, Image, ScrollView } from "react-native";
import InfoBox from "../components/InfoBox";
import { theme } from "../theme";

export default function DetailScreen({ route }) {
  const { item } = route.params;

  return (
    <ScrollView 
      style={{ 
        flex: 1, 
        backgroundColor: theme.colors.background,
        padding: theme.spacing.medium,
      }}
      showsVerticalScrollIndicator={false}
    >
      <View style={{
        backgroundColor: theme.colors.surface,
        borderRadius: 16,
        padding: 15,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: theme.colors.border,
        alignItems: "flex-start",
      }}>
        <Image
          source={item.image}
          style={{ 
            width: "100%", 
            height: 220, 
            borderRadius: 12,
            marginBottom: 10,
          }}
          resizeMode="cover"
        />
      </View>
      <Text style={{ 
        marginTop: 10, 
        fontSize: 26, 
        fontWeight: "bold",
        color: theme.colors.text,
        textAlign: "left",
        fontFamily: "sans-serif",
      }}>
        {item.name}
      </Text>
      <InfoBox text={item.desc} alignLeft />
      <Text
        style={{
          marginTop: 30,
          fontSize: 22,
          fontWeight: "bold",
          marginBottom: 15,
          color: theme.colors.primary,
          textAlign: "left",
          fontFamily: "sans-serif",
        }}
      >
        Informações do destino
      </Text>
      <View style={{ gap: 10, marginBottom: 30 }}>
        {Object.entries(item.details).map(([key, value]) => (
          <View key={key} style={{ 
            backgroundColor: theme.colors.surface, 
            padding: 15, 
            borderRadius: 12,
            borderLeftWidth: 3,
            borderLeftColor: theme.colors.primary,
            marginBottom: 8,
            alignItems: "flex-start",
          }}>
            <Text style={{ 
              fontWeight: "bold", 
              fontSize: 14,
              color: theme.colors.primary,
              marginBottom: 4,
              fontFamily: "sans-serif",
              textAlign: "left",
            }}>
              {key.toUpperCase()}
            </Text>
            <Text style={{ 
              fontSize: 16, 
              color: theme.colors.text,
              lineHeight: 20,
              fontFamily: "sans-serif",
              textAlign: "left",
            }}>
              {value}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}