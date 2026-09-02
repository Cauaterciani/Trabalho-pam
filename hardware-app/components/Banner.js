import { View, Text, ImageBackground } from 'react-native';
import { theme } from '../theme';

export default function Banner({ title, subtitle }) {
  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=60' }}
      style={{ width: '100%', height: 170, borderRadius: 12, overflow: 'hidden', marginBottom: 16 }}
    >
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.28)', padding: 16, justifyContent: 'flex-end' }}>
        <Text style={{ color: '#fff', fontSize: 22, fontWeight: '800', fontFamily: 'sans-serif' }}>{title}</Text>
        <Text style={{ color: '#fff', fontSize: 14, marginTop: 6, fontFamily: 'sans-serif' }}>{subtitle}</Text>
      </View>
    </ImageBackground>
  );
}
