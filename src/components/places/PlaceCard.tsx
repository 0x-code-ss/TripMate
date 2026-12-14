import { Image } from "expo-image";
import { useState } from "react";
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import type { Place } from "@/features/places/mockPlaces";

type Props = {
  place: Place;
  onOpen: (id: string) => void;
  colors: {
    surface: string;
    ink: string;
    muted: string;
    border: string;
    accent: string;
  };
  width: `${number}%`;
};

export function PlaceCard({ place, onOpen, colors, width }: Props) {
  const [scale] = useState(() => new Animated.Value(1));
  const [hovered, setHovered] = useState(false);
  const animate = (toValue: number) =>
    Animated.spring(scale, {
      toValue,
      useNativeDriver: Platform.OS !== "web",
      friction: 7,
      tension: 90,
    }).start();
  return (
    <Animated.View
      style={[
        styles.card,
        {
          width,
          backgroundColor: colors.surface,
          borderColor: colors.border,
          transform: [{ scale }],
          elevation: hovered ? 5 : 1,
        },
      ]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`View ${place.name}`}
        onPress={() => onOpen(place.id)}
        onHoverIn={() => {
          setHovered(true);
          animate(1.02);
        }}
        onHoverOut={() => {
          setHovered(false);
          animate(1);
        }}
        onPressIn={() => animate(0.98)}
        onPressOut={() => animate(hovered ? 1.02 : 1)}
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
          <View style={styles.titleRow}>
            <Text
              style={[styles.title, { color: colors.ink }]}
              numberOfLines={2}
            >
              {place.name}
            </Text>
            <Text style={[styles.arrow, { color: colors.accent }]}>→</Text>
          </View>
          <Text style={[styles.location, { color: colors.muted }]}>
            ⌖ {place.location}
          </Text>
          <Text
            style={[styles.description, { color: colors.muted }]}
            numberOfLines={2}
          >
            {place.description}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    borderWidth: 1,
    overflow: "hidden",
    shadowColor: "#13302B",
    shadowOpacity: 0.07,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 5 },
  },
  image: { width: "100%", height: 170 },
  body: { padding: 19, minHeight: 160 },
  category: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.7,
    marginBottom: 8,
  },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  title: { flex: 1, fontSize: 21, lineHeight: 27, fontWeight: "800" },
  arrow: { fontSize: 22 },
  location: { fontSize: 13, marginTop: 5 },
  description: { fontSize: 13, lineHeight: 19, marginTop: 11 },
});
