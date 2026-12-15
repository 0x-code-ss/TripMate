import { Image } from "expo-image";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  Animated,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  type ScrollViewInstance,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PlaceCard } from "@/components/places/PlaceCard";
import { useThemeMode } from "@/context/theme-mode";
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
  const { colorMode, toggleColorMode } = useThemeMode();
  const colors = theme[colorMode];
  const [category, setCategory] = useState<Category>("All");
  const [hoveredCategory, setHoveredCategory] = useState<Category | null>(null);
  const [searchFocused, setSearchFocused] = useState(false);
  const [modeHovered, setModeHovered] = useState(false);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status>("loading");
  const [places, setPlaces] = useState<Place[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [intro] = useState(() => new Animated.Value(0));
  const [heroHover] = useState(() => new Animated.Value(0));
  const [heroHovered, setHeroHovered] = useState(false);
  const scrollRef = useRef<ScrollViewInstance>(null);
  const sectionY = useRef(0);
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
  const animateHero = (toValue: number) =>
    Animated.spring(heroHover, {
      toValue,
      useNativeDriver: Platform.OS !== "web",
      friction: 8,
      tension: 65,
    }).start();

  if (!hydrated)
    return <View style={{ flex: 1, backgroundColor: colors.background }} />;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        ref={scrollRef}
        keyboardShouldPersistTaps="handled"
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
              / EXPLORE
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
              YOUR NEXT DISCOVERY STARTS HERE
            </Text>
            <Text style={[styles.heading, { color: colors.ink }]}>
              Explore Places<Text style={{ color: colors.accent }}>.</Text>
            </Text>
            <Text style={[styles.subtitle, { color: colors.muted }]}>
              Find the little places that make a journey unforgettable.
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Explore attractions"
            onPress={() => {
              setCategory("Attractions");
              scrollRef.current?.scrollTo({
                y: Math.max(0, sectionY.current - 12),
                animated: true,
              });
            }}
            onHoverIn={() => {
              setHeroHovered(true);
              animateHero(1);
            }}
            onHoverOut={() => {
              setHeroHovered(false);
              animateHero(0);
            }}
            onPressIn={() => animateHero(0.6)}
            onPressOut={() => animateHero(heroHovered ? 1 : 0)}
            style={styles.hero}
          >
            <Animated.View
              style={[
                StyleSheet.absoluteFill,
                {
                  transform: [
                    {
                      scale: heroHover.interpolate({
                        inputRange: [0, 1],
                        outputRange: [1, 1.08],
                      }),
                    },
                  ],
                },
              ]}
            >
              <Image
                source={mockPlaces[3].image}
                style={StyleSheet.absoluteFill}
                contentFit="cover"
              />
            </Animated.View>
            <View style={[StyleSheet.absoluteFill, styles.heroShade]} />
            <View style={styles.heroContent}>
              <Text style={styles.heroLabel}>✦ GO SOMEWHERE NEW</Text>
              <Text style={styles.heroTitle}>
                Every great trip starts with curiosity.
              </Text>
              <Text style={styles.heroDescription}>
                A collection of places to make your own.
              </Text>
              <Animated.View
                style={[
                  styles.heroCta,
                  {
                    transform: [
                      {
                        translateX: heroHover.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0, 7],
                        }),
                      },
                    ],
                  },
                ]}
              >
                <Text style={styles.heroCtaText}>Explore attractions →</Text>
              </Animated.View>
            </View>
          </Pressable>
        </Animated.View>
        <View
          style={styles.sectionHeader}
          onLayout={(event) => {
            sectionY.current = event.nativeEvent.layout.y;
          }}
        >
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
            {
              backgroundColor: colors.surface,
              borderColor: searchFocused ? colors.accent : colors.border,
              shadowOpacity: searchFocused ? 0.12 : 0,
            },
          ]}
        >
          <Text style={[styles.searchIcon, { color: colors.accent }]}>⌕</Text>
          <TextInput
            accessibilityLabel="Search places"
            placeholder="Search places..."
            placeholderTextColor={colors.muted}
            value={query}
            onChangeText={setQuery}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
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
                  transform: [
                    {
                      translateY:
                        hoveredCategory === item && item !== category ? -3 : 0,
                    },
                  ],
                  elevation: hoveredCategory === item ? 3 : 0,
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
            {filtered.map((place, index) => (
              <PlaceCard
                key={place.id}
                place={place}
                index={index}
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
    marginBottom: 48,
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
  heroCta: {
    alignSelf: "flex-start",
    marginTop: 18,
    borderRadius: 100,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  heroCtaText: { color: "#18302E", fontSize: 12, fontWeight: "800" },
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
    shadowColor: "#157367",
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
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
  },
  modalCloseText: { color: "#18302E", fontSize: 15, fontWeight: "800" },
  modalBody: { padding: 25 },
  modalCategory: { fontSize: 11, fontWeight: "800", letterSpacing: 1.7 },
  modalTitle: { fontSize: 29, fontWeight: "800", marginTop: 6 },
  modalLocation: { fontSize: 14, marginTop: 3 },
  modalDescription: { fontSize: 15, lineHeight: 24, marginTop: 19 },
  mockNote: { fontSize: 12, marginTop: 21 },
});
