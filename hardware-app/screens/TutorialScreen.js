import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import { theme } from "../theme";

const topics = [
  { id: 1, icon: '🌞', title: 'Melhor época', desc: 'Saiba quando visitar cada região para aproveitar o clima.' },
  { id: 2, icon: '🧳', title: 'O que levar', desc: 'Checklist prático para diferentes tipos de viagem.' },
  { id: 3, icon: '🍽️', title: 'Gastronomia', desc: 'Pratos locais que você precisa experimentar.' },
  { id: 4, icon: '🚗', title: 'Transporte', desc: 'Como se locomover: apps, aluguel e transporte público.' },
  { id: 5, icon: '🏨', title: 'Hospedagem', desc: 'Dicas de bairros e tipos de acomodação.' },
  { id: 6, icon: '💡', title: 'Dicas Úteis', desc: 'Segurança, documentos e economia durante a viagem.' },
];

export default function TutorialScreen({ navigation }) {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.medium }} showsVerticalScrollIndicator={false}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <TouchableOpacity onPress={() => {
          try { if (navigation && typeof navigation.closeDrawer === 'function') navigation.closeDrawer(); } catch(e){}
          navigation.navigate('Destinos');
        }} style={{ padding: 8 }} accessibilityLabel="Voltar para Destinos">
          <Ionicons name="chevron-back" size={24} color={theme.colors.primary} />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 32, fontWeight: '800', color: theme.colors.primary, marginBottom: 6, fontFamily: 'sans-serif' }}>Guia de Viagem</Text>
          <Text style={{ fontSize: 16, color: theme.colors.muted, marginBottom: 16, fontFamily: 'sans-serif' }}>Conteúdo rápido e prático para planejar sua próxima aventura.</Text>
        </View>
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between' }}>
        {topics.map(t => (
          <View key={t.id} style={{
            width: '48%',
            backgroundColor: theme.colors.surface,
            borderRadius: 12,
            padding: 14,
            marginBottom: 12,
            borderWidth: 1,
            borderColor: theme.colors.border,
          }}>
            <Text style={{ fontSize: 28 }}>{t.icon}</Text>
            <Text style={{ fontSize: 18, fontWeight: '700', color: theme.colors.text, marginTop: 8, fontFamily: 'sans-serif' }}>{t.title}</Text>
            <Text style={{ marginTop: 6, color: theme.colors.muted, fontSize: 14, lineHeight: 20, fontFamily: 'sans-serif' }}>{t.desc}</Text>
          </View>
        ))}
      </View>

      <View style={{ marginTop: 18 }}>
        <Text style={{ fontSize: 20, fontWeight: '700', color: theme.colors.primary, marginBottom: 8, fontFamily: 'sans-serif' }}>Aprenda mais</Text>
        <View style={{ backgroundColor: theme.colors.surface, borderRadius: 12, padding: 12, borderWidth: 1, borderColor: theme.colors.border }}>
          <Text style={{ color: theme.colors.text, fontSize: 15, lineHeight: 20, fontFamily: 'sans-serif' }}>
            Aprofunde-se em cada tópico tocando em um destino e conferindo as informações detalhadas. Use o menu para navegar entre seções e salvar seus favoritos.
          </Text>
        </View>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}