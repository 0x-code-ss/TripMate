import { Image } from "expo-image";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import type { TripsThemeColors } from "@/components/trips/TripCard";
import type { Trip } from "@/data/mockTrips";

type Props = {
  trip: Trip | null;
  colors: TripsThemeColors;
  onClose: () => void;
  onExplore: () => void;
  onSaved: () => void;
};

export function TripDetailsModal({
  trip,
  colors,
  onClose,
  onExplore,
  onSaved,
}: Props) {
  const { height } = useWindowDimensions();
  const panelMaxHeight = Math.min(
    Math.round(height * 0.9),
    Math.max(height - 48, 240),
  );
  const imageHeight = height < 700 ? 132 : 210;

  return (
    <Modal
      visible={trip != null}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Pressable
          style={StyleSheet.absoluteFill}
          accessibilityLabel="Close trip details"
          onPress={onClose}
        />
        {trip && (
          <View
            style={[
              styles.panel,
              { backgroundColor: colors.surface, maxHeight: panelMaxHeight },
            ]}
          >
            <Image
              source={trip.image}
              style={[styles.image, { height: imageHeight }]}
              contentFit="cover"
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close trip details"
              onPress={onClose}
              style={styles.closeButton}
            >
              <Text style={styles.closeText}>✕</Text>
            </Pressable>
            <ScrollView
              style={styles.scrollBody}
              contentContainerStyle={styles.body}
              nestedScrollEnabled
            >
              <View style={styles.topMeta}>
                <Text style={[styles.status, { color: colors.accent }]}>
                  {trip.status.toUpperCase()} · {trip.duration.toUpperCase()}
                </Text>
                <Text style={[styles.dates, { color: colors.muted }]}>
                  {trip.dates}
                </Text>
              </View>
              <Text style={[styles.title, { color: colors.ink }]}>
                {trip.destination}
              </Text>
              <Text style={[styles.location, { color: colors.muted }]}>
                ⌖ {trip.location}
              </Text>
              <Text style={[styles.description, { color: colors.ink }]}>
                {trip.description}
              </Text>

              <View
                style={[
                  styles.highlightsBox,
                  {
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text
                  style={[styles.highlightsLabel, { color: colors.accent }]}
                >
                  {trip.category === "past"
                    ? "TRIP HIGHLIGHTS"
                    : "PLANNED STOPS"}
                </Text>
                {trip.highlights.map((item) => (
                  <Text
                    key={item}
                    style={[styles.highlightItem, { color: colors.ink }]}
                  >
                    • {item}
                  </Text>
                ))}
              </View>

              <View style={styles.actionRow}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    onClose();
                    onExplore();
                  }}
                  style={[styles.primaryBtn, { backgroundColor: colors.accent }]}
                >
                  <Text
                    style={[
                      styles.primaryBtnText,
                      { color: colors.background },
                    ]}
                  >
                    Explore places →
                  </Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    onClose();
                    onSaved();
                  }}
                  style={[
                    styles.secondaryBtn,
                    {
                      backgroundColor: colors.background,
                      borderColor: colors.border,
                    },
                  ]}
                >
                  <Text
                    style={[styles.secondaryBtnText, { color: colors.ink }]}
                  >
                    Saved places
                  </Text>
                </Pressable>
              </View>
            </ScrollView>
          </View>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "rgba(7, 24, 20, 0.66)",
  },
  panel: {
    width: "100%",
    maxWidth: 540,
    borderRadius: 20,
    overflow: "hidden",
  },
  image: {
    width: "100%",
  },
  closeButton: {
    position: "absolute",
    top: 15,
    right: 15,
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  closeText: {
    color: "#18302E",
    fontSize: 15,
    fontWeight: "800",
  },
  scrollBody: {
    width: "100%",
    flexShrink: 1,
    minHeight: 0,
  },
  body: {
    padding: 24,
  },
  topMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  status: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  dates: {
    fontSize: 12,
    fontWeight: "600",
  },
  title: {
    fontSize: 27,
    fontWeight: "800",
    marginTop: 6,
  },
  location: {
    fontSize: 14,
    marginTop: 3,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    marginTop: 14,
  },
  highlightsBox: {
    marginTop: 18,
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    gap: 6,
  },
  highlightsLabel: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.6,
    marginBottom: 4,
  },
  highlightItem: {
    fontSize: 13,
    lineHeight: 20,
  },
  actionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 20,
  },
  primaryBtn: {
    borderRadius: 100,
    paddingHorizontal: 18,
    paddingVertical: 11,
  },
  primaryBtnText: {
    fontSize: 13,
    fontWeight: "800",
  },
  secondaryBtn: {
    borderRadius: 100,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  secondaryBtnText: {
    fontSize: 13,
    fontWeight: "700",
  },
});
