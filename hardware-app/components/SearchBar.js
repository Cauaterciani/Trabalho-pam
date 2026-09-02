import { View, TextInput } from 'react-native';
import { theme } from '../theme';

export default function SearchBar({ value, onChange }) {
  return (
    <View style={{
      width: '100%',
      backgroundColor: theme.colors.surface,
      padding: 10,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: theme.colors.border,
      marginBottom: 12,
    }}>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder="Procure por destinos, praias, cidades..."
        placeholderTextColor={theme.colors.muted}
        style={{ fontSize: 16, color: theme.colors.text, fontFamily: 'sans-serif' }}
      />
    </View>
  );
}
