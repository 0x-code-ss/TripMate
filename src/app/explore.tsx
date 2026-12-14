<<<<<<< HEAD

import { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import PlaceCard from '@/components/places/PlaceCard';
import {
  mockPlaces,
  type PlaceCategory,
} from '@/features/places/mockPlaces';

const categories = [
  'All',
  'Hotels',
  'Restaurants',
  'Cafes',
  'Attractions',
  'Parks',
  'Museums',
] as const;

type CategoryFilter = (typeof categories)[number];

export default function ExploreScreen() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('All');

  const filteredPlaces = useMemo(() => {
    const query = search.trim().toLowerCase();

    return mockPlaces.filter((place) => {
      const matchesSearch =
        place.name.toLowerCase().includes(query) ||
        place.location.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === 'All' ||
        place.category === (selectedCategory as PlaceCategory);

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  const handlePlacePress = (placeId: string) => {
    // Place Details navigation can be connected once its route is available.
    console.log('Selected place:', placeId);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredPlaces}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PlaceCard
            place={item}
            onPress={() => handlePlacePress(item.id)}
          />
        )}
        ListHeaderComponent={
          <View>
            <Text style={styles.heading}>Explore Places</Text>
            <Text style={styles.subtitle}>
              Discover amazing places for your next adventure.
            </Text>

            <View style={styles.searchContainer}>
              <Text style={styles.searchIcon}>⌕</Text>

              <TextInput
                style={styles.searchInput}
                placeholder="Search places..."
                placeholderTextColor="#9CA3AF"
                value={search}
                onChangeText={setSearch}
                returnKeyType="search"
              />

              {search.length > 0 && (
                <Pressable onPress={() => setSearch('')}>
                  <Text style={styles.clearButton}>×</Text>
                </Pressable>
              )}
            </View>

            <Text style={styles.sectionTitle}>Categories</Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryList}
            >
              {categories.map((category) => {
                const isSelected = selectedCategory === category;

                return (
                  <Pressable
                    key={category}
                    onPress={() => setSelectedCategory(category)}
                    style={[
                      styles.categoryChip,
                      isSelected && styles.selectedChip,
                    ]}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        isSelected && styles.selectedCategoryText,
                      ]}
                    >
                      {category}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            <View style={styles.resultsHeader}>
              <Text style={styles.sectionTitle}>Popular Places</Text>
              <Text style={styles.resultsCount}>
                {filteredPlaces.length} found
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyTitle}>No places found</Text>
            <Text style={styles.emptyMessage}>
              Try another search or select a different category.
            </Text>
            <Pressable
              style={styles.resetButton}
              onPress={() => {
                setSearch('');
                setSelectedCategory('All');
              }}
            >
              <Text style={styles.resetButtonText}>Clear filters</Text>
            </Pressable>
          </View>
        }
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      />
=======
import { Image } from "expo-image";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  Animated,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useColorScheme,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PlaceCard } from "@/components/places/PlaceCard";
import {
  categories,
  mockPlaces,
  type Place,
} from "@/features/places/mockPlaces";

type Category = (typeof categories)[number];
type Status = "loading" | "ready" | "error";
const theme = {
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
type Colors = typeof theme.light;
const subscribe = () => () => {};
const client = () => true;
const server = () => false;

function PlacesState({
  kind,
  colors,
  onRetry,
}: {
  kind: "loading" | "empty" | "error";
  colors: Colors;
  onRetry?: () => void;
}) {
  const copy = {
    loading: ["Finding places for you", "Getting everything ready to explore."],
    empty: [
      "No places found",
      "Try another name or category. There is more to discover.",
    ],
    error: [
      "Places are unavailable",
      "We could not load places. Please try again.",
    ],
  }[kind];
  return (
    <View
      style={[
        styles.state,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <Text style={[styles.stateIcon, { color: colors.accent }]}>
        {kind === "loading" ? "◌" : kind === "error" ? "!" : "✳"}
      </Text>
      <Text style={[styles.stateTitle, { color: colors.ink }]}>{copy[0]}</Text>
      <Text style={[styles.stateBody, { color: colors.muted }]}>{copy[1]}</Text>
      {onRetry && (
        <Pressable
          accessibilityRole="button"
          onPress={onRetry}
          style={[styles.stateButton, { backgroundColor: colors.accent }]}
        >
          <Text style={[styles.stateButtonText, { color: colors.background }]}>
            {kind === "error" ? "Try again" : "Show all places"}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const colors = theme[useColorScheme() === "dark" ? "dark" : "light"];
  const [category, setCategory] = useState<Category>("All");
  const [hoveredCategory, setHoveredCategory] = useState<Category | null>(null);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status>("loading");
  const [places, setPlaces] = useState<Place[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [intro] = useState(() => new Animated.Value(0));
  const hydrated = useSyncExternalStore(subscribe, client, server);
  const isWide = width >= 760;
  const cardWidth: `${number}%` =
    width >= 1120 ? "31.8%" : isWide ? "48.5%" : "100%";

  const loadPlaces = () => {
    setStatus("loading");
    try {
      setPlaces(mockPlaces);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  };
  useEffect(() => {
    const timer = setTimeout(loadPlaces, 350);
    Animated.timing(intro, {
      toValue: 1,
      duration: 650,
      useNativeDriver: Platform.OS !== "web",
    }).start();
    return () => clearTimeout(timer);
  }, [intro]);

  const filtered = useMemo(
    () =>
      places.filter(
        (place) =>
          (category === "All" || place.category === category) &&
          place.name.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [places, category, query],
  );
  // A future Place Details route can use this stable ID as its route parameter.
  const selectedPlace = places.find((place) => place.id === selectedId);
  const reset = () => {
    setQuery("");
    setCategory("All");
  };

  if (!hydrated)
    return <View style={{ flex: 1, backgroundColor: colors.background }} />;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.page,
          {
            paddingTop: Platform.OS === "web" ? 32 : insets.top + 20,
            paddingBottom: insets.bottom + 112,
          },
        ]}
      >
        <Text style={[styles.brand, { color: colors.accent }]}>
          ✳ TRIPMATE{" "}
          <Text style={{ color: colors.muted, fontWeight: "500" }}>
            / EXPLORE
          </Text>
        </Text>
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
              YOUR NEXT DISCOVERY STARTS HERE
            </Text>
            <Text style={[styles.heading, { color: colors.ink }]}>
              Explore Places<Text style={{ color: colors.accent }}>.</Text>
            </Text>
            <Text style={[styles.subtitle, { color: colors.muted }]}>
              Find the little places that make a journey unforgettable.
            </Text>
          </View>
          <View style={styles.hero}>
            <Image
              source={mockPlaces[3].image}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
            />
            <View style={[StyleSheet.absoluteFill, styles.heroShade]} />
            <View style={styles.heroContent}>
              <Text style={styles.heroLabel}>✦ GO SOMEWHERE NEW</Text>
              <Text style={styles.heroTitle}>
                Every great trip starts with curiosity.
              </Text>
              <Text style={styles.heroDescription}>
                A collection of places to make your own.
              </Text>
            </View>
          </View>
        </Animated.View>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={[styles.sectionEyebrow, { color: colors.accent }]}>
              MADE FOR EXPLORING
            </Text>
            <Text style={[styles.sectionTitle, { color: colors.ink }]}>
              Find your place
            </Text>
          </View>
          <Text style={[styles.count, { color: colors.muted }]}>
            {status === "ready" ? `${filtered.length} places` : ""}
          </Text>
        </View>
        <View
          style={[
            styles.search,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.searchIcon, { color: colors.accent }]}>⌕</Text>
          <TextInput
            accessibilityLabel="Search places"
            placeholder="Search places..."
            placeholderTextColor={colors.muted}
            value={query}
            onChangeText={setQuery}
            returnKeyType="search"
            style={[styles.searchInput, { color: colors.ink }]}
          />
          {query.length > 0 && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={() => setQuery("")}
              hitSlop={12}
            >
              <Text style={[styles.clearIcon, { color: colors.muted }]}>✕</Text>
            </Pressable>
          )}
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          {categories.map((item) => (
            <Pressable
              key={item}
              accessibilityRole="button"
              accessibilityState={{ selected: item === category }}
              onPress={() => setCategory(item)}
              onHoverIn={() => setHoveredCategory(item)}
              onHoverOut={() => setHoveredCategory(null)}
              style={({ pressed }) => [
                styles.chip,
                {
                  backgroundColor:
                    item === category
                      ? colors.accent
                      : hoveredCategory === item
                        ? colors.pale
                        : colors.surface,
                  borderColor:
                    item === category ? colors.accent : colors.border,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  { color: item === category ? colors.background : colors.ink },
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
        {status === "loading" ? (
          <PlacesState kind="loading" colors={colors} />
        ) : status === "error" ? (
          <PlacesState kind="error" colors={colors} onRetry={loadPlaces} />
        ) : filtered.length === 0 ? (
          <PlacesState kind="empty" colors={colors} onRetry={reset} />
        ) : (
          <View style={styles.grid}>
            {filtered.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                colors={colors}
                width={cardWidth}
                onOpen={setSelectedId}
              />
            ))}
          </View>
        )}
        <Text style={[styles.footer, { color: colors.muted }]}>
          Discover your kind of place. ✳
        </Text>
      </ScrollView>
      <Modal
        visible={selectedPlace != null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedId(null)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable
            style={StyleSheet.absoluteFill}
            accessibilityLabel="Close place details"
            onPress={() => setSelectedId(null)}
          />
          {selectedPlace && (
            <View
              style={[styles.modalPanel, { backgroundColor: colors.surface }]}
            >
              <Image
                source={selectedPlace.image}
                style={styles.modalImage}
                contentFit="cover"
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close place details"
                onPress={() => setSelectedId(null)}
                style={styles.modalClose}
              >
                <Text style={styles.modalCloseText}>✕</Text>
              </Pressable>
              <View style={styles.modalBody}>
                <Text style={[styles.modalCategory, { color: colors.accent }]}>
                  {selectedPlace.category.toUpperCase()}
                </Text>
                <Text style={[styles.modalTitle, { color: colors.ink }]}>
                  {selectedPlace.name}
                </Text>
                <Text style={[styles.modalLocation, { color: colors.muted }]}>
                  ⌖ {selectedPlace.location}
                </Text>
                <Text style={[styles.modalDescription, { color: colors.ink }]}>
                  {selectedPlace.description}
                </Text>
                <Text style={[styles.mockNote, { color: colors.muted }]}>
                  Sample place · Details coming soon
                </Text>
              </View>
            </View>
          )}
        </View>
      </Modal>
>>>>>>> origin/codex/animated-explore-screen
    </View>
  );
}

const styles = StyleSheet.create({
<<<<<<< HEAD
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 30,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 6,
    marginBottom: 22,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 52,
  },
  searchIcon: {
    fontSize: 25,
    color: '#6B7280',
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
  },
  clearButton: {
    fontSize: 24,
    color: '#6B7280',
    paddingHorizontal: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginTop: 24,
    marginBottom: 14,
  },
  categoryList: {
    gap: 10,
    paddingBottom: 4,
  },
  categoryChip: {
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  selectedChip: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  categoryText: {
    color: '#4B5563',
    fontSize: 13,
    fontWeight: '600',
  },
  selectedCategoryText: {
    color: '#FFFFFF',
  },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  resultsCount: {
    color: '#6B7280',
    fontSize: 13,
    marginTop: 24,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 45,
  },
  emptyIcon: {
    fontSize: 38,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  emptyMessage: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
  },
  resetButton: {
    marginTop: 18,
    backgroundColor: '#2563EB',
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 10,
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
=======
  page: {
    width: "100%",
    maxWidth: 1180,
    alignSelf: "center",
    paddingHorizontal: 24,
  },
  brand: {
    fontSize: 12,
    letterSpacing: 1.5,
    fontWeight: "800",
    marginBottom: 48,
  },
  headingWrap: { marginBottom: 27 },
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
  subtitle: { fontSize: 16, lineHeight: 25, marginTop: 5 },
  hero: {
    height: 270,
    borderRadius: 22,
    overflow: "hidden",
    justifyContent: "flex-end",
    padding: 26,
  },
  heroShade: { backgroundColor: "rgba(8, 29, 27, 0.5)" },
  heroContent: { maxWidth: 600 },
  heroLabel: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 8,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 35,
    lineHeight: 41,
    fontWeight: "800",
    letterSpacing: -1,
  },
  heroDescription: { color: "#EDF5EE", fontSize: 14, marginTop: 8 },
  sectionHeader: {
    marginTop: 51,
    marginBottom: 22,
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
  count: { fontSize: 12, paddingBottom: 5 },
  search: {
    height: 54,
    borderRadius: 13,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 17,
    gap: 10,
  },
  searchIcon: { fontSize: 27, lineHeight: 30 },
  searchInput: { flex: 1, fontSize: 14 },
  clearIcon: { fontSize: 16, paddingHorizontal: 5 },
  chips: { gap: 9, paddingVertical: 18 },
  chip: {
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 17,
    paddingVertical: 10,
  },
  chipText: { fontSize: 13, fontWeight: "700" },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 19,
    marginTop: 2,
  },
  state: {
    borderWidth: 1,
    borderRadius: 18,
    alignItems: "center",
    paddingVertical: 58,
    paddingHorizontal: 20,
  },
  stateIcon: { fontSize: 34, marginBottom: 8 },
  stateTitle: { fontSize: 23, fontWeight: "800" },
  stateBody: { fontSize: 14, textAlign: "center", marginTop: 7 },
  stateButton: {
    marginTop: 22,
    borderRadius: 100,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  stateButtonText: { fontSize: 13, fontWeight: "800" },
  footer: { textAlign: "center", fontSize: 12, marginTop: 40 },
  modalBackdrop: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "rgba(7, 24, 20, 0.66)",
  },
  modalPanel: {
    width: "100%",
    maxWidth: 540,
    borderRadius: 20,
    overflow: "hidden",
  },
  modalImage: { width: "100%", height: 230 },
  modalClose: {
    position: "absolute",
    top: 15,
    right: 15,
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
>>>>>>> origin/codex/animated-explore-screen
  },
  modalCloseText: { color: "#18302E", fontSize: 15, fontWeight: "800" },
  modalBody: { padding: 25 },
  modalCategory: { fontSize: 11, fontWeight: "800", letterSpacing: 1.7 },
  modalTitle: { fontSize: 29, fontWeight: "800", marginTop: 6 },
  modalLocation: { fontSize: 14, marginTop: 3 },
  modalDescription: { fontSize: 15, lineHeight: 24, marginTop: 19 },
  mockNote: { fontSize: 12, marginTop: 21 },
});
