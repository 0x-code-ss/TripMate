import { useRouter } from "expo-router";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  Animated,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  TripCard,
  type TripsThemeColors,
} from "@/components/trips/TripCard";
import { TripDetailsModal } from "@/components/trips/TripDetailsModal";
import { TripsEmptyState } from "@/components/trips/TripsEmptyState";
import { useThemeMode } from "@/context/theme-mode";
import { mockTrips, type Trip } from "@/data/mockTrips";

type FilterTab = "All" | "Upcoming" | "Past";

const theme: Record<"light" | "dark", TripsThemeColors> = {
  light: {
    background: "#F7F8F5",
    surface: "#FFFFFF",
    ink: "#18302E",
    muted: "#687B76",
    border: "#E3EAE5",
    accent: "#157367",
    pale: "#EAF4EF",
  },
  dark: {
    background: "#111D1B",
    surface: "#1C2B28",
    ink: "#F5F8F3",
    muted: "#A9BAB3",
    border: "#344640",
    accent: "#8ED5BD",
    pale: "#294139",
  },
};

const filterTabs: FilterTab[] = ["All", "Upcoming", "Past"];
const subscribe = () => () => {};
const client = () => true;
const server = () => false;

export default function TripsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { colorMode, toggleColorMode } = useThemeMode();
  const colors = theme[colorMode];

  const [trips, setTrips] = useState<Trip[]>(mockTrips);
  const [filter, setFilter] = useState<FilterTab>("All");
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [modeHovered, setModeHovered] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<FilterTab | null>(null);
  const [intro] = useState(() => new Animated.Value(0));

  const hydrated = useSyncExternalStore(subscribe, client, server);
  const isWide = width >= 760;
  const cardWidth: `${number}%` =
    width >= 1120 ? "31.8%" : isWide ? "48.5%" : "100%";

  useEffect(() => {
    Animated.timing(intro, {
      toValue: 1,
      duration: 550,
      useNativeDriver: Platform.OS !== "web",
    }).start();
  }, [intro]);

  const upcomingTrips = useMemo(
    () => trips.filter((t) => t.category === "upcoming"),
    [trips],
  );
  const pastTrips = useMemo(
    () => trips.filter((t) => t.category === "past"),
    [trips],
  );

  const showUpcoming =
    (filter === "All" || filter === "Upcoming") && upcomingTrips.length > 0;
  const showPast =
    (filter === "All" || filter === "Past") && pastTrips.length > 0;
  const isEmpty = !showUpcoming && !showPast;

  const goToExplore = () => router.push("/explore");
  const goToSaved = () => router.push("/saved");

  if (!hydrated) {
    return <View style={{ flex: 1, backgroundColor: colors.background }} />;
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        contentContainerStyle={[
          styles.page,
          {
            paddingTop: Platform.OS === "web" ? 32 : insets.top + 20,
            paddingBottom: insets.bottom + 112,
          },
        ]}
      >
        <View style={styles.topBar}>
          <Text style={[styles.brand, { color: colors.accent }]}>
            ✳ TRIPMATE{" "}
            <Text style={{ color: colors.muted, fontWeight: "500" }}>
              / MY TRIPS
            </Text>
          </Text>
          <Pressable
            accessibilityRole="switch"
            accessibilityLabel="Dark mode"
            accessibilityState={{ checked: colorMode === "dark" }}
            onPress={toggleColorMode}
            onHoverIn={() => setModeHovered(true)}
            onHoverOut={() => setModeHovered(false)}
            style={({ pressed }) => [
              styles.modeToggle,
              {
                backgroundColor: modeHovered ? colors.pale : colors.surface,
                borderColor: modeHovered ? colors.accent : colors.border,
                opacity: pressed ? 0.75 : 1,
                transform: [{ translateY: modeHovered ? -2 : 0 }],
              },
            ]}
          >
            <Text style={[styles.modeToggleText, { color: colors.ink }]}>
              {colorMode === "dark" ? "☾ Dark" : "☀ Light"}
            </Text>
          </Pressable>
        </View>

        <Animated.View
          style={{
            opacity: intro,
            transform: [
              {
                translateY: intro.interpolate({
                  inputRange: [0, 1],
                  outputRange: [14, 0],
                }),
              },
            ],
          }}
        >
          <View style={styles.headingWrap}>
            <Text style={[styles.eyebrow, { color: colors.accent }]}>
              YOUR PERSONAL TRAVEL LOG
            </Text>
            <Text style={[styles.heading, { color: colors.ink }]}>
              My Trips<Text style={{ color: colors.accent }}>.</Text>
            </Text>
            <Text style={[styles.subtitle, { color: colors.muted }]}>
              Keep track of your upcoming itineraries and revisit past journeys.
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <View
              style={[
                styles.statCard,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.statNumber, { color: colors.accent }]}>
                {upcomingTrips.length}
              </Text>
              <Text style={[styles.statLabel, { color: colors.muted }]}>
                Upcoming
              </Text>
            </View>
            <View
              style={[
                styles.statCard,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.statNumber, { color: colors.ink }]}>
                {pastTrips.length}
              </Text>
              <Text style={[styles.statLabel, { color: colors.muted }]}>
                Completed
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Explore destinations to plan a trip"
              onPress={goToExplore}
              style={({ pressed }) => [
                styles.planCtaCard,
                {
                  backgroundColor: colors.pale,
                  borderColor: colors.accent,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <Text style={[styles.planCtaEyebrow, { color: colors.accent }]}>
                PLAN NEXT
              </Text>
              <Text style={[styles.planCtaTitle, { color: colors.ink }]}>
                Explore places →
              </Text>
            </Pressable>
          </View>
        </Animated.View>

        <View style={styles.controlsRow}>
          <View style={styles.chips}>
            {filterTabs.map((tab) => {
              const active = filter === tab;
              return (
                <Pressable
                  key={tab}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  onPress={() => setFilter(tab)}
                  onHoverIn={() => setHoveredTab(tab)}
                  onHoverOut={() => setHoveredTab(null)}
                  style={({ pressed }) => [
                    styles.chip,
                    {
                      backgroundColor: active
                        ? colors.accent
                        : hoveredTab === tab
                          ? colors.pale
                          : colors.surface,
                      borderColor: active ? colors.accent : colors.border,
                      opacity: pressed ? 0.75 : 1,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      { color: active ? colors.background : colors.ink },
                    ]}
                  >
                    {tab}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={() =>
              setTrips((prev) => (prev.length > 0 ? [] : mockTrips))
            }
            style={({ pressed }) => [
              styles.demoToggle,
              {
                borderColor: colors.border,
                backgroundColor: colors.surface,
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            <Text style={[styles.demoToggleText, { color: colors.muted }]}>
              {trips.length > 0 ? "Preview empty state" : "Restore trips"}
            </Text>
          </Pressable>
        </View>

        {isEmpty ? (
          <View style={styles.emptyWrap}>
            <TripsEmptyState
              colors={colors}
              onExplore={goToExplore}
              onRestore={
                trips.length === 0 ? () => setTrips(mockTrips) : undefined
              }
            />
          </View>
        ) : (
          <>
            {showUpcoming && (
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <View>
                    <Text
                      style={[styles.sectionEyebrow, { color: colors.accent }]}
                    >
                      ON THE CALENDAR
                    </Text>
                    <Text style={[styles.sectionTitle, { color: colors.ink }]}>
                      Upcoming Trips
                    </Text>
                  </View>
                  <Text style={[styles.count, { color: colors.muted }]}>
                    {upcomingTrips.length}{" "}
                    {upcomingTrips.length === 1 ? "trip" : "trips"}
                  </Text>
                </View>
                <View style={styles.grid}>
                  {upcomingTrips.map((trip, index) => (
                    <TripCard
                      key={trip.id}
                      trip={trip}
                      colors={colors}
                      width={cardWidth}
                      index={index}
                      onOpen={setSelectedTrip}
                    />
                  ))}
                </View>
              </View>
            )}

            {showPast && (
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <View>
                    <Text
                      style={[styles.sectionEyebrow, { color: colors.muted }]}
                    >
                      COMPLETED JOURNEYS
                    </Text>
                    <Text style={[styles.sectionTitle, { color: colors.ink }]}>
                      Past Trips
                    </Text>
                  </View>
                  <Text style={[styles.count, { color: colors.muted }]}>
                    {pastTrips.length}{" "}
                    {pastTrips.length === 1 ? "trip" : "trips"}
                  </Text>
                </View>
                <View style={styles.grid}>
                  {pastTrips.map((trip, index) => (
                    <TripCard
                      key={trip.id}
                      trip={trip}
                      colors={colors}
                      width={cardWidth}
                      index={index}
                      onOpen={setSelectedTrip}
                    />
                  ))}
                </View>
              </View>
            )}
          </>
        )}

        <Text style={[styles.footer, { color: colors.muted }]}>
          Every journey worth remembering starts here. ✳
        </Text>
      </ScrollView>

      <TripDetailsModal
        trip={selectedTrip}
        colors={colors}
        onClose={() => setSelectedTrip(null)}
        onExplore={goToExplore}
        onSaved={goToSaved}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    width: "100%",
    maxWidth: 1180,
    alignSelf: "center",
    paddingHorizontal: 24,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 42,
  },
  brand: {
    fontSize: 12,
    letterSpacing: 1.5,
    fontWeight: "800",
  },
  modeToggle: {
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  modeToggleText: {
    fontSize: 12,
    fontWeight: "800",
  },
  headingWrap: {
    marginBottom: 24,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2.3,
    marginBottom: 9,
  },
  heading: {
    fontSize: 43,
    lineHeight: 53,
    fontWeight: "800",
    letterSpacing: -2,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 25,
    marginTop: 5,
  },
  summaryRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 26,
  },
  statCard: {
    minWidth: 112,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  statNumber: {
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: "600",
    marginTop: 2,
  },
  planCtaCard: {
    flex: 1,
    minWidth: 180,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 14,
    justifyContent: "center",
  },
  planCtaEyebrow: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.6,
    marginBottom: 4,
  },
  planCtaTitle: {
    fontSize: 16,
    fontWeight: "800",
  },
  controlsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 12,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 17,
    paddingVertical: 10,
  },
  chipText: {
    fontSize: 13,
    fontWeight: "700",
  },
  demoToggle: {
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  demoToggleText: {
    fontSize: 12,
    fontWeight: "600",
  },
  emptyWrap: {
    marginTop: 18,
  },
  section: {
    marginTop: 28,
  },
  sectionHeader: {
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 8,
  },
  sectionEyebrow: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 6,
  },
  sectionTitle: {
    fontSize: 30,
    lineHeight: 38,
    fontWeight: "800",
    letterSpacing: -1,
  },
  count: {
    fontSize: 12,
    paddingBottom: 5,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 19,
  },
  footer: {
    textAlign: "center",
    fontSize: 12,
    marginTop: 44,
  },
});
