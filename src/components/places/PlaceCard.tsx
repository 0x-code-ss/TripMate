
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Place } from '@/features/places/mockPlaces';

interface PlaceCardProps {
  place: Place;
  onPress?: (place: Place) => void;
}

export default function PlaceCard({ place, onPress }: PlaceCardProps) {
  return (
    <Pressable
      style={styles.card}
      onPress={() => onPress?.(place)}
    >
      <View style={styles.imagePlaceholder}>
        <Text style={styles.imageIcon}>📍</Text>
      </View>

      <View style={styles.details}>
        <Text style={styles.category}>{place.category}</Text>
        <Text style={styles.name} numberOfLines={1}>
          {place.name}
        </Text>
        <Text style={styles.location} numberOfLines={1}>
          📍 {place.location}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginBottom: 14,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  imagePlaceholder: {
    width: 90,
    height: 90,
    borderRadius: 10,
    backgroundColor: '#E8F0FE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageIcon: {
    fontSize: 30,
  },
  details: {
    flex: 1,
    marginLeft: 14,
  },
  category: {
    color: '#2563EB',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 5,
  },
  name: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  location: {
    color: '#6B7280',
    fontSize: 13,
  },
});
