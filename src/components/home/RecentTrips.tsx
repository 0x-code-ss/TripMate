import { Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import type { HomeTrip } from "@/data/mockDestinations";
import type { HomeColors } from "./theme";

type Props = {
  trips: HomeTrip[];
  colors: HomeColors;
  onPlan: () => void;
};

export function RecentTrips({ trips, colors, onPlan }: Props) {
  const { width } = useWindowDimensions();

  if (trips.length === 0) {
    return (
      <View style={[
        styles.empty,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
      ]}>
        <Text style={{ color: colors.accent, fontSize: 32 }}>✧</Text>
        <Text style={[styles.title, { color: colors.ink }]}>
          No trips planned yet
        </Text>
        <Text style={{ color: colors.muted, textAlign: "center" }}>
          Your next adventure starts with a little planning.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={onPlan}
          style={{ backgroundColor: colors.pale, padding: 14, borderRadius: 12 }}
        >
          <Text style={{ color: colors.accent, fontWeight: "700" }}>
            Plan a trip →
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={{ gap: 12, flexDirection: width >= 850 ? "row" : "column" }}>
      {trips.map((trip) => (
        <View
          key={trip.id}
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={[styles.icon, { backgroundColor: colors.pale }]}>
            <Text style={{ color: colors.accent, fontSize: 22 }}>⌖</Text>
          </View>

          <View style={{ flex: 1, gap: 5 }}>
            <Text style={[styles.title, { color: colors.ink }]}>
              {trip.destination}
            </Text>
            <Text style={{ color: colors.muted, fontSize: 12 }}>
              {trip.dates}
            </Text>
            <Text style={{ color: colors.accent, fontSize: 12, fontWeight: "700" }}>
              {trip.status}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 17,
    fontWeight: "800",
  },
  empty: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 28,
    alignItems: "center",
    gap: 12,
  },
});
