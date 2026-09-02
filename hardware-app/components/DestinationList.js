import { View } from 'react-native';
import DestinationCard from './DestinationCard';

export default function DestinationList({ items, onPressItem }) {
  return (
    <View style={{ width: '100%' }}>
      {items.map(it => (
        <DestinationCard key={it.id} item={it} onPress={() => onPressItem(it)} />
      ))}
    </View>
  );
}
