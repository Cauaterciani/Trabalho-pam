import { View, Image, Text, TouchableOpacity } from 'react-native';
import { theme } from '../theme';

export default function DestinationCard({ item, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={{ width: '100%', marginBottom: 14 }}>
      <View style={{ flexDirection: 'row', backgroundColor: theme.colors.surface, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: theme.colors.border, alignItems: 'center' }}>
        <Image source={item.image} style={{ width: 96, height: 72, borderRadius: 8, marginRight: 12 }} resizeMode="cover" />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 18, fontWeight: '700', color: theme.colors.text, fontFamily: 'sans-serif' }}>{item.name}</Text>
          <Text style={{ marginTop: 6, color: theme.colors.muted, fontSize: 13, fontFamily: 'sans-serif' }}>{item.shortDescription}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
