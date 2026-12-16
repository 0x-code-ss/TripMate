import { useMemo, useState } from "react";
import { useRouter } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PlaceCard } from "@/components/places/PlaceCard";
import { QuickAction } from "@/components/home/QuickAction";
import { RecentTrips } from "@/components/home/RecentTrips";
import { homeTheme } from "@/components/home/theme";
import {
  mockHomeTrips,
  searchDestinations,
} from "@/data/mockDestinations";
import { useThemeMode } from "@/context/theme-mode";

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { colorMode, toggleColorMode } = useThemeMode();
  const colors = homeTheme[colorMode];

  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [showSampleTrips, setShowSampleTrips] = useState(true);

  const destinations = useMemo(
    () => searchDestinations(query),
    [query]
  );

  const isWide = width >= 850;

  const cardWidth: `${number}%` =
    width >= 1100
      ? "23.5%"
      : width >= 650
        ? "48%"
        : "100%";

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{
        paddingTop: insets.top + 20,
        paddingBottom: insets.bottom + 100,
        paddingHorizontal: width < 650 ? 18 : 32,
      }}
    >
      <View style={styles.page}>

        {/* Branding and profile */}

        <View style={styles.topBar}>
          <View style={styles.brandRow}>
            <View
              style={[
                styles.logo,
                { backgroundColor: colors.accent },
              ]}
            >
              <Text
                style={{
                  color: colors.background,
                  fontSize: 25,
                }}
              >
                ✦
              </Text>
            </View>

            <View>
              <Text style={[styles.brand, { color: colors.ink }]}>
                TripMate
              </Text>
              <Text style={{ color: colors.muted, fontSize: 12 }}>
                Your journey starts here.
              </Text>
            </View>
          </View>

          <View style={styles.topActions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Toggle color theme"
              onPress={toggleColorMode}
              style={[
                styles.iconButton,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text style={{ color: colors.accent, fontSize: 23 }}>
                {colorMode === "dark" ? "☀" : "☾"}
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Open profile"
              onPress={() => router.push("/profile")}
              style={[
                styles.iconButton,
                {
                  backgroundColor: colors.pale,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text
                style={{
                  color: colors.accent,
                  fontWeight: "800",
                }}
              >
                ME
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Welcome and destination search */}

        <View
          style={[
            styles.hero,
            {
              backgroundColor: colors.pale,
              borderColor: colors.border,
              padding: isWide ? 38 : 18,
            },
          ]}
        >
          <Text style={[styles.eyebrow, { color: colors.accent }]}>
            DISCOVER. EXPLORE. EXPERIENCE.
          </Text>

          <Text
            style={[
              styles.heroTitle,
              {
                color: colors.ink,
                fontSize: isWide ? 48 : 32,
                lineHeight: isWide ? 56 : 39,
              },
            ]}
          >
            Where do you want to go?
          </Text>

          <Text style={[styles.subtitle, { color: colors.muted }]}>
            Find your next favorite destination, explore new places
            and make every journey memorable.
          </Text>

          <View
            style={[
              styles.search,
              {
                backgroundColor: colors.surface,
                borderColor: searchFocused
                  ? colors.accent
                  : colors.border,
              },
            ]}
          >
            <Text style={{ fontSize: 25, color: colors.accent }}>
              ⌕
            </Text>

            <TextInput
              accessibilityLabel="Search destinations"
              placeholder="Search destinations..."
              placeholderTextColor={colors.muted}
              value={query}
              onChangeText={setQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              style={[styles.input, { color: colors.ink }]}
              returnKeyType="search"
            />

            {query.length > 0 && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                onPress={() => setQuery("")}
                hitSlop={10}
              >
                <Text style={{ color: colors.accent, fontSize: 23 }}>
                  ×
                </Text>
              </Pressable>
            )}
          </View>
        </View>

        {/* Quick actions */}

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.ink }]}>
            Quick actions
          </Text>

          <Text style={{ color: colors.muted }}>
            Everything you need for your next adventure.
          </Text>

          <View
            style={{
              flexDirection: isWide ? "row" : "column",
              gap: 14,
            }}
          >
            <QuickAction
              title="Explore Places"
              subtitle="Discover somewhere new"
              icon="⌖"
              colors={colors}
              onPress={() => router.push("/explore")}
            />

            <QuickAction
              title="Plan a Trip"
              subtitle="Organize your next journey"
              icon="✈"
              colors={colors}
              onPress={() => router.push("/trips")}
            />

            <QuickAction
              title="Saved Places"
              subtitle="Revisit your favorites"
              icon="♡"
              colors={colors}
              onPress={() => router.push("/saved")}
            />
          </View>
        </View>

        {/* Popular destinations */}

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text
              style={[
                styles.sectionTitle,
                { color: colors.ink, flex: 1 },
              ]}
            >
              {query.trim() ? "Search results" : "Popular destinations"}
            </Text>

            <Pressable
              accessibilityRole="button"
              onPress={() => router.push("/explore")}
            >
              <Text
                style={{ color: colors.accent, fontWeight: "700" }}
              >
                Explore all →
              </Text>
            </Pressable>
          </View>

          <Text style={{ color: colors.muted }}>
            {destinations.length} sample destinations to discover
          </Text>

          {destinations.length > 0 ? (
            <View style={styles.cardGrid}>
              {destinations.map((destination, index) => (
                <PlaceCard
                  key={destination.id}
                  place={destination}
                  colors={colors}
                  width={cardWidth}
                  index={index}
                  onOpen={(id) => router.push({
                        pathname: "/place/[id]",
                        params: { id },
                      })}
                />
              ))}
            </View>
          ) : (
            <View
              style={[
                styles.empty,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text style={{ color: colors.accent, fontSize: 32 }}>
                ⌕
              </Text>

              <Text style={[styles.sectionTitle, { color: colors.ink }]}>
                No destinations found
              </Text>

              <Text style={{ color: colors.muted }}>
                Try another name, location or category.
              </Text>

              <Pressable
                accessibilityRole="button"
                onPress={() => setQuery("")}
                style={[
                  styles.smallButton,
                  { backgroundColor: colors.pale },
                ]}
              >
                <Text style={{ color: colors.accent, fontWeight: "700" }}>
                  Clear search
                </Text>
              </Pressable>
            </View>
          )}
        </View>

        {/* Recent trips */}

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text
              style={[
                styles.sectionTitle,
                { color: colors.ink, flex: 1 },
              ]}
            >
              Recent trips
            </Text>

            <Pressable
              accessibilityRole="button"
              onPress={() => router.push("/trips")}
            >
              <Text style={{ color: colors.accent, fontWeight: "700" }}>
                My trips →
              </Text>
            </Pressable>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={{ color: colors.muted, flex: 1 }}>
              Your journey at a glance
            </Text>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Toggle sample trips"
              onPress={() => setShowSampleTrips((value) => !value)}
              style={[
                styles.smallButton,
                { backgroundColor: colors.pale },
              ]}
            >
              <Text
                style={{ color: colors.accent, fontSize: 12, fontWeight: "700" }}
              >
                {showSampleTrips ? "Hide samples" : "Show samples"}
              </Text>
            </Pressable>
          </View>

          <RecentTrips
            trips={showSampleTrips ? mockHomeTrips : []}
            colors={colors}
            onPlan={() => router.push("/trips")}
          />
        </View>

        <Text
          style={{
            color: colors.muted,
            textAlign: "center",
            fontSize: 12,
            paddingVertical: 20,
          }}
        >
          TripMate · Preview with sample destinations and trips
        </Text>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    width: "100%",
    maxWidth: 1240,
    alignSelf: "center",
    gap: 28,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 10,
  },
  brand: {
    fontSize: 24,
    fontWeight: "800",
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  topActions: {
    flexDirection: "row",
    gap: 8,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  hero: {
    borderRadius: 24,
    borderWidth: 1,
    gap: 18,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
  },
  heroTitle: {
    fontWeight: "800",
    maxWidth: 760,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 24,
    maxWidth: 580,
  },
  search: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderRadius: 16,
    minHeight: 60,
    paddingHorizontal: 17,
    gap: 12,
    maxWidth: 720,
    marginTop: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 15,
  },
  section: {
    gap: 14,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "800",
  },
  cardGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  empty: {
    borderRadius: 20,
    borderWidth: 1,
    alignItems: "center",
    padding: 24,
    gap: 14,
  },
  smallButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
});
