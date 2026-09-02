import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';

export default function Header({ title, navigation }) {
  const openDrawer = () => {
    // navigation might be the child stack navigator; try parent if toggleDrawer not present
    try {
      if (navigation && typeof navigation.toggleDrawer === 'function') {
        navigation.toggleDrawer();
        return;
      }
      const parent = navigation && typeof navigation.getParent === 'function' ? navigation.getParent() : null;
      if (parent && typeof parent.toggleDrawer === 'function') {
        parent.toggleDrawer();
        return;
      }
    } catch (e) {
      // ignore errors
    }
  };

  return (
    <View style={{
      width: '100%',
      paddingVertical: 18,
      paddingHorizontal: 16,
      backgroundColor: theme.colors.primary,
      borderBottomLeftRadius: 12,
      borderBottomRightRadius: 12,
    }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons name="location-outline" size={28} color="#fff" />
          <Text style={{ color: '#fff', fontSize: 20, fontWeight: '700', marginLeft: 10, fontFamily: 'sans-serif' }}>{title}</Text>
        </View>
        <TouchableOpacity onPress={openDrawer} accessibilityLabel="Abrir menu">
          <Ionicons name="menu" size={26} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
