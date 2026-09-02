import React, { useState, useMemo } from "react";
import { View, ScrollView } from "react-native";
import { destinosList } from "../data/destinos";
import { theme } from "../theme";
import Header from "../components/Header";
import Banner from "../components/Banner";
import SearchBar from "../components/SearchBar";
import DestinationList from "../components/DestinationList";
import Footer from "../components/Footer";

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState("");

  const handlePress = (item) => navigation.navigate('Detalhes', { item });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return destinosList;
    return destinosList.filter(d => (
      d.name.toLowerCase().includes(q) ||
      (d.shortDescription || '').toLowerCase().includes(q) ||
      (d.desc || '').toLowerCase().includes(q)
    ));
  }, [query]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <Header title="Destinos Brasil" navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: theme.spacing.medium }} showsVerticalScrollIndicator={false}>
        <Banner title="Explore o Brasil" subtitle="Praias, trilhas e cidades para a sua próxima viagem" />
        <SearchBar value={query} onChange={setQuery} />
        <DestinationList items={filtered} onPressItem={handlePress} />
        <Footer alignLeft />
      </ScrollView>
    </View>
  );
}