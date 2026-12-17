import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { Place } from "@/features/places/mockPlaces";

type SavedPlaceCardProps = {
  place: Place;
  colors: {
    surface: string;
    border: string;
    accent: string;
    ink: string;
    muted: string;
  };
  width: `${number}%`;
  onOpen: (id: Place["id"]) => void;
  onRemove: (id: Place["id"]) => void;
};

export function SavedPlaceCard({
  place,
  colors,
  width,
  onOpen,
  onRemove,
}: SavedPlaceCardProps) {
  return (
    <View
      style={[
        styles.panel,
        { width, backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Open ${place.name} details, ${place.category}, ${place.location}`}
        onPress={() => onOpen(place.id)}
        style={({ pressed }) => [styles.content, pressed && styles.pressed]}
      >
        <Image
          source={place.image}
          style={styles.image}
          contentFit="cover"
          transition={250}
        />
        <View style={styles.body}>
          <Text style={[styles.category, { color: colors.accent }]}>
            {place.category.toUpperCase()}
          </Text>
          <Text style={[styles.name, { color: colors.ink }]}>{place.name}</Text>
          <Text style={[styles.location, { color: colors.muted }]}>
            ⌖ {place.location}
          </Text>
        </View>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Remove ${place.name} from saved places`}
        onPress={() => onRemove(place.id)}
        style={({ pressed }) => [styles.favorite, pressed && styles.pressed]}
      >
        <Text style={styles.heart}>♥</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { borderRadius: 18, borderWidth: 1, overflow: "hidden" },
  content: { flexGrow: 1 },
  image: { height: 170, width: "100%" },
  favorite: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
  },
  pressed: { opacity: 0.75, transform: [{ scale: 0.96 }] },
  heart: { fontSize: 24, color: "#157367" },
  body: { padding: 19 },
  category: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.7,
    marginBottom: 8,
  },
  name: { fontSize: 21, lineHeight: 27, fontWeight: "800" },
  location: { fontSize: 13, marginTop: 5 },
});
