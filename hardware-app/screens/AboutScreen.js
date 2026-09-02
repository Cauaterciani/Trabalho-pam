import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import { theme } from "../theme";

const developers = [
  {
    id: 1,
    name: "Edgar",
    icon: "👨‍💻",
  },
  {
    id: 2,
    name: "Cauã",
    icon: "👨‍💻",
  }
];

export default function AboutScreen({ navigation }) {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.medium }} showsVerticalScrollIndicator={false}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <TouchableOpacity onPress={() => {
          try { if (navigation && typeof navigation.closeDrawer === 'function') navigation.closeDrawer(); } catch(e){}
          navigation.navigate('Destinos');
        }} style={{ padding: 8 }} accessibilityLabel="Voltar">
          <Ionicons name="chevron-back" size={24} color={theme.colors.primary} />
        </TouchableOpacity>
        <Text style={{ fontSize: 28, fontWeight: '800', color: theme.colors.primary, fontFamily: 'sans-serif' }}>Sobre Nós</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={{ backgroundColor: theme.colors.surface, borderRadius: 12, padding: 16, marginBottom: 24, borderWidth: 1, borderColor: theme.colors.border }}>
        <Text style={{ fontSize: 20, fontWeight: '700', color: theme.colors.text, marginBottom: 8, fontFamily: 'sans-serif' }}>Destinos Brasil</Text>
        <Text style={{ fontSize: 14, color: theme.colors.muted, lineHeight: 22, fontFamily: 'sans-serif' }}>
          Criado para ajudar turistas a descobrirem os melhores destinos turísticos do Brasil, com informações sobre cada região.
        </Text>
      </View>

      <Text style={{ fontSize: 22, fontWeight: '700', color: theme.colors.primary, marginBottom: 16, fontFamily: 'sans-serif' }}>Desenvolvedores</Text>

      {developers.map(dev => (
        <View key={dev.id} style={{
          backgroundColor: theme.colors.surface,
          borderRadius: 12,
          padding: 16,
          marginBottom: 14,
          borderWidth: 1,
          borderColor: theme.colors.border,
          alignItems: 'center',
        }}>
          <Text style={{ fontSize: 48, marginBottom: 12 }}>{dev.icon}</Text>
          <Text style={{ fontSize: 20, fontWeight: '700', color: theme.colors.text, fontFamily: 'sans-serif', textAlign: 'center' }}>{dev.name}</Text>
        </View>
      ))}

      <View style={{ marginTop: 8, marginBottom: 30, alignItems: 'center' }}>
        <Text style={{ fontSize: 12, color: theme.colors.muted, fontFamily: 'sans-serif' }}>Versão 1.0.0 © 2025</Text>
      </View>
    </ScrollView>
  );
}
