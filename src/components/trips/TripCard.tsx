import { Image } from "expo-image";
import { useEffect, useState } from "react";
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import type { Trip } from "@/data/mockTrips";

export type TripsThemeColors = {
  background: string;
  surface: string;
  ink: string;
  muted: string;
  border: string;
  accent: string;
  pale: string;
};

type Props = {
  trip: Trip;
  colors: TripsThemeColors;
  width: `${number}%`;
  index: number;
  onOpen: (trip: Trip) => void;
};

export function TripCard({ trip, colors, width, index, onOpen }: Props) {
  const [hover] = useState(() => new Animated.Value(0));
  const [entrance] = useState(() => new Animated.Value(0));
  const [hovered, setHovered] = useState(false);
  const isPast = trip.category === "past";

  const animate = (toValue: number) =>
    Animated.spring(hover, {
      toValue,
      useNativeDriver: Platform.OS !== "web",
      friction: 8,
      tension: 80,
    }).start();

  useEffect(() => {
    Animated.timing(entrance, {
      toValue: 1,
      duration: 460,
      delay: Math.min(index, 6) * 70,
      useNativeDriver: Platform.OS !== "web",
    }).start();
  }, [entrance, index]);

  const lift = hover.interpolate({ inputRange: [0, 1], outputRange: [0, -7] });
  const cardScale = hover.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.025],
  });
  const imageScale = hover.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.09],
  });
  const entranceY = entrance.interpolate({
    inputRange: [0, 1],
    outputRange: [22, 0],
  });
  const cueY = hover.interpolate({ inputRange: [0, 1], outputRange: [8, 0] });

  const badgeBg = isPast
    ? colors.background
    : trip.status === "Confirmed"
      ? colors.accent
      : colors.pale;
  const badgeText = isPast
    ? colors.muted
    : trip.status === "Confirmed"
      ? colors.background
      : colors.accent;

  return (
    <Animated.View
      style={[
        styles.card,
        {
          width,
          backgroundColor: colors.surface,
          borderColor: hovered ? colors.accent : colors.border,
          opacity: entrance,
          transform: [
            { translateY: entranceY },
            { translateY: lift },
            { scale: cardScale },
          ],
          shadowOpacity: hovered ? 0.18 : 0.07,
          shadowRadius: hovered ? 22 : 14,
          elevation: hovered ? 8 : 1,
        },
      ]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`View trip details for ${trip.destination}`}
        onPress={() => onOpen(trip)}
        onHoverIn={() => {
          setHovered(true);
          animate(1);
        }}
        onHoverOut={() => {
          setHovered(false);
          animate(0);
        }}
        onPressIn={() => animate(0.55)}
        onPressOut={() => animate(hovered ? 1 : 0)}
      >
        <View style={styles.imageWrap}>
          <Animated.View
            style={[
              styles.imageMotion,
              {
                opacity: isPast ? 0.82 : 1,
                transform: [{ scale: imageScale }],
              },
            ]}
          >
            <Image
              source={trip.image}
              style={styles.image}
              contentFit="cover"
              transition={250}
            />
          </Animated.View>
          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor: badgeBg,
                borderColor: isPast ? colors.border : "transparent",
                borderWidth: isPast ? 1 : 0,
              },
            ]}
          >
            <Text style={[styles.statusBadgeText, { color: badgeText }]}>
              {trip.status.toUpperCase()}
            </Text>
          </View>
          <Animated.View
            pointerEvents="none"
            style={[
              styles.imageCue,
              { opacity: hover, transform: [{ translateY: cueY }] },
            ]}
          >
            <Text style={styles.imageCueText}>
              {isPast ? "VIEW RECAP →" : "VIEW PLAN →"}
            </Text>
          </Animated.View>
        </View>

        <View style={styles.body}>
          <View style={styles.metaRow}>
            <Text
              style={[
                styles.dates,
                { color: isPast ? colors.muted : colors.accent },
              ]}
            >
              {trip.dates}
            </Text>
            <Text style={[styles.duration, { color: colors.muted }]}>
              {trip.duration}
            </Text>
          </View>

          <View style={styles.titleRow}>
            <Text
              style={[styles.title, { color: colors.ink }]}
              numberOfLines={2}
            >
              {trip.destination}
            </Text>
            <Text
              style={[
                styles.arrow,
                { color: isPast ? colors.muted : colors.accent },
              ]}
            >
              →
            </Text>
          </View>

          <Text style={[styles.location, { color: colors.muted }]}>
            ⌖ {trip.location}
          </Text>

          <Text
            style={[styles.description, { color: colors.muted }]}
            numberOfLines={2}
          >
            {trip.description}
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
  imageWrap: {
    height: 170,
    overflow: "hidden",
  },
  imageMotion: {
    width: "100%",
    height: "100%",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  statusBadge: {
    position: "absolute",
    top: 13,
    left: 13,
    borderRadius: 100,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  imageCue: {
    position: "absolute",
    right: 13,
    bottom: 13,
    borderRadius: 100,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  imageCueText: {
    color: "#18302E",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },
  body: {
    padding: 19,
    minHeight: 168,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 8,
  },
  dates: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.6,
  },
  duration: {
    fontSize: 11,
    fontWeight: "600",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: 21,
    lineHeight: 27,
    fontWeight: "800",
  },
  arrow: {
    fontSize: 22,
  },
  location: {
    fontSize: 13,
    marginTop: 5,
  },
  description: {
    fontSize: 13,
    lineHeight: 19,
    marginTop: 11,
  },
});
