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

type Category = "All places" | "Culture" | "Nature" | "Coast" | "Adventure";
type Destination = {
  id: string;
  place: string;
  country: string;
  category: Exclude<Category, "All places">;
  image: number;
  description: string;
  duration: string;
  bestTime: string;
  highlights: string[];
  tag: string;
};
const categories: Category[] = [
  "All places",
  "Culture",
  "Nature",
  "Coast",
  "Adventure",
];
const destinations: Destination[] = [
  {
    id: "japan",
    place: "Kyoto",
    country: "Japan",
    category: "Culture",
    image: require("@/assets/images/destinations/japan.jpg"),
    description:
      "A slower side of Japan, where lantern-lit lanes lead to quiet temples and timeless gardens.",
    duration: "5–7 days",
    bestTime: "March – May",
    highlights: [
      "Arashiyama bamboo grove",
      "Fushimi Inari at sunrise",
      "Evening in Gion",
    ],
    tag: "CULTURAL ESCAPE",
  },
  {
    id: "italy",
    place: "Cinque Terre",
    country: "Italy",
    category: "Coast",
    image: require("@/assets/images/destinations/italy.jpg"),
    description:
      "Colorful villages, cliffside walks, and long lunches above the Ligurian Sea.",
    duration: "3–5 days",
    bestTime: "April – October",
    highlights: [
      "The coastal walking trail",
      "Sunset in Manarola",
      "Local pesto and seafood",
    ],
    tag: "COASTAL FAVORITE",
  },
  {
    id: "iceland",
    place: "South Coast",
    country: "Iceland",
    category: "Adventure",
    image: require("@/assets/images/destinations/iceland.jpg"),
    description:
      "Follow open roads past waterfalls, black sand beaches, and otherworldly landscapes.",
    duration: "6–8 days",
    bestTime: "June – September",
    highlights: [
      "Skógafoss waterfall",
      "Reynisfjara beach",
      "Jökulsárlón glacier lagoon",
    ],
    tag: "WILD & WONDERFUL",
  },
  {
    id: "bali",
    place: "Ubud",
    country: "Bali, Indonesia",
    category: "Nature",
    image: require("@/assets/images/destinations/bali.jpg"),
    description:
      "Mornings in the rice terraces, art-filled afternoons, and a little room to breathe.",
    duration: "4–6 days",
    bestTime: "April – October",
    highlights: [
      "Tegallalang rice terraces",
      "Campuhan Ridge Walk",
      "Balinese cooking class",
    ],
    tag: "SLOW TRAVEL",
  },
  {
    id: "swiss",
    place: "Lauterbrunnen",
    country: "Switzerland",
    category: "Nature",
    image: require("@/assets/images/destinations/swiss.jpg"),
    description:
      "An alpine valley of waterfalls, meadow trails, and mountain views in every direction.",
    duration: "4–5 days",
    bestTime: "May – September",
    highlights: [
      "Staubbach Falls",
      "Mürren mountain village",
      "Hiking in the valley",
    ],
    tag: "ALPINE AIR",
  },
];
const palettes = {
  light: {
    background: "#F7F8F5",
    surface: "#FFFFFF",
    ink: "#18302E",
    muted: "#697A76",
    line: "#E4EAE5",
    accent: "#157367",
    pale: "#EAF4EF",
  },
  dark: {
    background: "#111D1B",
    surface: "#1C2B28",
    ink: "#F5F8F3",
    muted: "#A9BAB3",
    line: "#344640",
    accent: "#8ED5BD",
    pale: "#294139",
  },
};
type Palette = typeof palettes.light;
const subscribeToHydration = () => () => {};
const isHydrated = () => true;
const isServer = () => false;

function DestinationCard({
  item,
  palette,
  width,
  saved,
  onSave,
  onOpen,
}: {
  item: Destination;
  palette: Palette;
  width: `${number}%`;
  saved: boolean;
  onSave: () => void;
  onOpen: () => void;
}) {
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
          backgroundColor: palette.surface,
          borderColor: palette.line,
          transform: [{ scale }],
          elevation: hovered ? 6 : 1,
        },
      ]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Explore ${item.place}, ${item.country}`}
        onPress={onOpen}
        onHoverIn={() => {
          setHovered(true);
          animate(1.025);
        }}
        onHoverOut={() => {
          setHovered(false);
          animate(1);
        }}
        onPressIn={() => animate(0.98)}
        onPressOut={() => animate(hovered ? 1.025 : 1)}
      >
        <View style={styles.cardImageWrap}>
          <Image
            source={item.image}
            style={styles.cardImage}
            contentFit="cover"
            transition={250}
          />
          <View style={styles.cardCategory}>
            <Text style={styles.cardCategoryText}>
              {item.category.toUpperCase()}
            </Text>
          </View>
        </View>
        <View style={styles.cardBody}>
          <View style={styles.cardTitleRow}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.cardTitle, { color: palette.ink }]}>
                {item.place}
              </Text>
              <Text style={[styles.cardCountry, { color: palette.muted }]}>
                {item.country}
              </Text>
            </View>
            <Text style={[styles.cardArrow, { color: palette.accent }]}>→</Text>
          </View>
          <Text
            style={[styles.cardDescription, { color: palette.muted }]}
            numberOfLines={2}
          >
            {item.description}
          </Text>
        </View>
      </Pressable>
      <View style={[styles.cardFooter, { borderTopColor: palette.line }]}>
        <Text style={[styles.cardDuration, { color: palette.ink }]}>
          ◷ {item.duration}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            saved
              ? `Remove ${item.place} from saved places`
              : `Save ${item.place}`
          }
          onPress={onSave}
          hitSlop={12}
          style={({ pressed }) => [
            styles.saveButton,
            { backgroundColor: palette.pale, opacity: pressed ? 0.7 : 1 },
          ]}
        >
          <Text style={[styles.saveButtonText, { color: palette.accent }]}>
            {saved ? "♥  Saved" : "♡  Save"}
          </Text>
        </Pressable>
      </View>
    </Animated.View>
  );
}

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const palette = palettes[useColorScheme() === "dark" ? "dark" : "light"];
  const [category, setCategory] = useState<Category>("All places");
  const [hoveredCategory, setHoveredCategory] = useState<Category | null>(null);
  const [query, setQuery] = useState("");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [selected, setSelected] = useState<Destination | null>(null);
  const [intro] = useState(() => new Animated.Value(0));
  const isWide = width >= 760;
  const cardWidth: `${number}%` =
    width >= 1100 ? "31.8%" : isWide ? "48.5%" : "100%";
  useEffect(() => {
    Animated.timing(intro, {
      toValue: 1,
      duration: 650,
      useNativeDriver: Platform.OS !== "web",
    }).start();
  }, [intro]);
  const filtered = useMemo(
    () =>
      destinations.filter((item) => {
        const needle = query.trim().toLowerCase();
        return (
          (category === "All places" || item.category === category) &&
          (!needle ||
            `${item.place} ${item.country} ${item.category} ${item.description}`
              .toLowerCase()
              .includes(needle))
        );
      }),
    [category, query],
  );
  const toggleSaved = (id: string) =>
    setSavedIds((ids) =>
      ids.includes(id) ? ids.filter((savedId) => savedId !== id) : [...ids, id],
    );
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    isHydrated,
    isServer,
  );

  if (!hydrated)
    return <View style={{ flex: 1, backgroundColor: palette.background }} />;

  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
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
        <View style={styles.topBar}>
          <Text style={[styles.brand, { color: palette.accent }]}>
            ✳ TRIPMATE{" "}
            <Text style={{ color: palette.muted, fontWeight: "500" }}>
              / EXPLORE
            </Text>
          </Text>
          <View
            style={[styles.savedCounter, { backgroundColor: palette.pale }]}
          >
            <Text style={[styles.savedCounterText, { color: palette.accent }]}>
              ♥ {savedIds.length} saved
            </Text>
          </View>
        </View>
        <Animated.View
          style={{
            opacity: intro,
            transform: [
              {
                translateY: intro.interpolate({
                  inputRange: [0, 1],
                  outputRange: [16, 0],
                }),
              },
            ],
          }}
        >
          <View style={styles.headingWrap}>
            <Text style={[styles.eyebrow, { color: palette.accent }]}>
              THE WORLD IS WAITING
            </Text>
            <Text style={[styles.heading, { color: palette.ink }]}>
              Where to next<Text style={{ color: palette.accent }}>?</Text>
            </Text>
            <Text style={[styles.subtitle, { color: palette.muted }]}>
              Find a place that feels like your kind of adventure.
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Explore Kyoto"
            onPress={() => setSelected(destinations[0])}
            style={({ pressed }) => [
              styles.hero,
              { opacity: pressed ? 0.93 : 1 },
            ]}
          >
            <Image
              source={destinations[0].image}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
            />
            <View style={[StyleSheet.absoluteFill, styles.heroShade]} />
            <View style={styles.heroTop}>
              <Text style={styles.heroTag}>✦ EDITOR&apos;S PICK</Text>
              <Text style={styles.heroIssue}>01 / 05</Text>
            </View>
            <View style={styles.heroBottom}>
              <Text style={styles.heroKicker}>JAPAN · CULTURE</Text>
              <Text style={[styles.heroTitle, { fontSize: isWide ? 47 : 36 }]}>
                A little magic in Kyoto.
              </Text>
              <Text style={styles.heroSubtitle}>
                Temple paths, tea houses, and unforgettable mornings.
              </Text>
              <View style={styles.heroButton}>
                <Text style={styles.heroButtonText}>Explore Kyoto →</Text>
              </View>
            </View>
          </Pressable>
        </Animated.View>
        <View style={styles.discoveryHeader}>
          <View>
            <Text style={[styles.sectionEyebrow, { color: palette.accent }]}>
              CURATED FOR THE CURIOUS
            </Text>
            <Text style={[styles.sectionTitle, { color: palette.ink }]}>
              Discover places
            </Text>
          </View>
          <Text style={[styles.resultCount, { color: palette.muted }]}>
            {filtered.length}{" "}
            {filtered.length === 1 ? "destination" : "destinations"}
          </Text>
        </View>
        <View
          style={[
            styles.searchBox,
            { backgroundColor: palette.surface, borderColor: palette.line },
          ]}
        >
          <Text style={[styles.searchIcon, { color: palette.accent }]}>⌕</Text>
          <TextInput
            accessibilityLabel="Search destinations"
            placeholder="Search a place, country, or feeling..."
            placeholderTextColor={palette.muted}
            value={query}
            onChangeText={setQuery}
            returnKeyType="search"
            style={[styles.searchInput, { color: palette.ink }]}
          />
          {query.length > 0 && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={() => setQuery("")}
              hitSlop={12}
            >
              <Text style={[styles.clearSearch, { color: palette.muted }]}>
                ✕
              </Text>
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
                      ? palette.accent
                      : hoveredCategory === item
                        ? palette.pale
                        : palette.surface,
                  borderColor:
                    item === category ? palette.accent : palette.line,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  {
                    color: item === category ? palette.background : palette.ink,
                  },
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
        {filtered.length ? (
          <View style={styles.grid}>
            {filtered.map((item) => (
              <DestinationCard
                key={item.id}
                item={item}
                palette={palette}
                width={cardWidth}
                saved={savedIds.includes(item.id)}
                onSave={() => toggleSaved(item.id)}
                onOpen={() => setSelected(item)}
              />
            ))}
          </View>
        ) : (
          <View
            style={[
              styles.empty,
              { backgroundColor: palette.surface, borderColor: palette.line },
            ]}
          >
            <Text style={styles.emptyIcon}>✳</Text>
            <Text style={[styles.emptyTitle, { color: palette.ink }]}>
              No places found
            </Text>
            <Text style={[styles.emptyBody, { color: palette.muted }]}>
              Try a different search or category and keep exploring.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                setQuery("");
                setCategory("All places");
              }}
              style={[styles.resetButton, { backgroundColor: palette.accent }]}
            >
              <Text style={[styles.resetText, { color: palette.background }]}>
                Show all places
              </Text>
            </Pressable>
          </View>
        )}
        <Text style={[styles.endNote, { color: palette.muted }]}>
          Made for the moments that take you somewhere new. ✳
        </Text>
      </ScrollView>
      <Modal
        visible={selected !== null}
        animationType="fade"
        transparent
        onRequestClose={() => setSelected(null)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setSelected(null)}
            accessibilityLabel="Close destination details"
          />
          {selected && (
            <View
              style={[styles.modalPanel, { backgroundColor: palette.surface }]}
            >
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.modalImageWrap}>
                  <Image
                    source={selected.image}
                    style={StyleSheet.absoluteFill}
                    contentFit="cover"
                  />
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Close destination details"
                    onPress={() => setSelected(null)}
                    style={styles.modalClose}
                  >
                    <Text style={styles.modalCloseText}>✕</Text>
                  </Pressable>
                </View>
                <View style={styles.modalContent}>
                  <Text
                    style={[styles.modalEyebrow, { color: palette.accent }]}
                  >
                    {selected.tag}
                  </Text>
                  <Text style={[styles.modalTitle, { color: palette.ink }]}>
                    {selected.place}
                  </Text>
                  <Text style={[styles.modalCountry, { color: palette.muted }]}>
                    {selected.country}
                  </Text>
                  <Text
                    style={[styles.modalDescription, { color: palette.ink }]}
                  >
                    {selected.description}
                  </Text>
                  <View
                    style={[styles.modalFacts, { borderColor: palette.line }]}
                  >
                    <View>
                      <Text
                        style={[styles.factLabel, { color: palette.muted }]}
                      >
                        SUGGESTED STAY
                      </Text>
                      <Text style={[styles.factValue, { color: palette.ink }]}>
                        {selected.duration}
                      </Text>
                    </View>
                    <View>
                      <Text
                        style={[styles.factLabel, { color: palette.muted }]}
                      >
                        BEST TIME
                      </Text>
                      <Text style={[styles.factValue, { color: palette.ink }]}>
                        {selected.bestTime}
                      </Text>
                    </View>
                  </View>
                  <Text
                    style={[styles.highlightsTitle, { color: palette.ink }]}
                  >
                    Don&apos;t miss
                  </Text>
                  {selected.highlights.map((highlight, index) => (
                    <View key={highlight} style={styles.highlightRow}>
                      <Text
                        style={[
                          styles.highlightNumber,
                          { color: palette.accent },
                        ]}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </Text>
                      <Text
                        style={[styles.highlightText, { color: palette.ink }]}
                      >
                        {highlight}
                      </Text>
                    </View>
                  ))}
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => toggleSaved(selected.id)}
                    style={({ pressed }) => [
                      styles.modalSave,
                      {
                        backgroundColor: palette.accent,
                        opacity: pressed ? 0.8 : 1,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.modalSaveText,
                        { color: palette.background },
                      ]}
                    >
                      {savedIds.includes(selected.id)
                        ? "♥  Saved to your places"
                        : "♡  Save this place"}
                    </Text>
                  </Pressable>
                </View>
              </ScrollView>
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
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 48,
    gap: 12,
  },
  brand: { fontSize: 12, letterSpacing: 1.5, fontWeight: "800" },
  savedCounter: {
    borderRadius: 100,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  savedCounterText: { fontSize: 12, fontWeight: "700" },
  headingWrap: { marginBottom: 27 },
  eyebrow: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2.5,
    marginBottom: 9,
  },
  heading: {
    fontSize: 43,
    lineHeight: 52,
    letterSpacing: -2.2,
    fontWeight: "800",
  },
  subtitle: { fontSize: 16, lineHeight: 25, marginTop: 5 },
  hero: {
    height: 350,
    overflow: "hidden",
    borderRadius: 22,
    justifyContent: "space-between",
    padding: 27,
  },
  heroShade: { backgroundColor: "rgba(10, 29, 28, 0.42)" },
  heroTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  heroTag: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 100,
    overflow: "hidden",
  },
  heroIssue: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
  },
  heroBottom: { alignItems: "flex-start" },
  heroKicker: {
    color: "#E8F4E9",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 7,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontWeight: "800",
    letterSpacing: -1.8,
    lineHeight: 54,
    maxWidth: 620,
  },
  heroSubtitle: {
    color: "#F1F5EF",
    fontSize: 14,
    marginTop: 2,
    marginBottom: 16,
  },
  heroButton: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 100,
  },
  heroButtonText: { color: "#18302E", fontWeight: "800", fontSize: 13 },
  discoveryHeader: {
    marginTop: 53,
    marginBottom: 23,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 12,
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
    letterSpacing: -1.2,
  },
  resultCount: { fontSize: 12, paddingBottom: 5 },
  searchBox: {
    height: 54,
    borderRadius: 13,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 17,
    gap: 10,
  },
  searchIcon: { fontSize: 28, lineHeight: 31, marginTop: -4 },
  searchInput: { flex: 1, fontSize: 14 },
  clearSearch: { fontSize: 16, paddingHorizontal: 5 },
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
  card: {
    borderRadius: 18,
    borderWidth: 1,
    overflow: "hidden",
    shadowColor: "#152E28",
    shadowOpacity: 0.07,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
  },
  cardImageWrap: { height: 193, overflow: "hidden" },
  cardImage: { width: "100%", height: "100%" },
  cardCategory: {
    position: "absolute",
    top: 14,
    left: 14,
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "rgba(255,255,255,0.94)",
  },
  cardCategoryText: {
    color: "#1A534A",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  cardBody: { paddingHorizontal: 20, paddingTop: 19 },
  cardTitleRow: { flexDirection: "row", alignItems: "flex-start" },
  cardTitle: { fontSize: 23, fontWeight: "800", letterSpacing: -0.6 },
  cardCountry: { fontSize: 13, marginTop: 1 },
  cardArrow: { fontSize: 22, marginTop: 1 },
  cardDescription: {
    fontSize: 13,
    lineHeight: 20,
    marginTop: 14,
    minHeight: 40,
  },
  cardFooter: {
    borderTopWidth: 1,
    paddingTop: 14,
    marginTop: 17,
    marginHorizontal: 20,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  cardDuration: { fontSize: 12, fontWeight: "700" },
  saveButton: { borderRadius: 100, paddingHorizontal: 13, paddingVertical: 8 },
  saveButtonText: { fontSize: 12, fontWeight: "800" },
  empty: {
    borderWidth: 1,
    borderRadius: 18,
    paddingVertical: 60,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  emptyIcon: { color: "#62AD92", fontSize: 35, marginBottom: 10 },
  emptyTitle: { fontSize: 24, fontWeight: "800" },
  emptyBody: { fontSize: 14, textAlign: "center", marginTop: 6 },
  resetButton: {
    borderRadius: 100,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginTop: 22,
  },
  resetText: { fontWeight: "800", fontSize: 13 },
  endNote: { textAlign: "center", fontSize: 12, marginTop: 40 },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(7, 24, 20, 0.66)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalPanel: {
    width: "100%",
    maxWidth: 590,
    maxHeight: "90%",
    borderRadius: 22,
    overflow: "hidden",
  },
  modalImageWrap: { height: 230 },
  modalClose: {
    position: "absolute",
    right: 15,
    top: 15,
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  modalCloseText: { color: "#18302E", fontSize: 15, fontWeight: "800" },
  modalContent: { padding: 27 },
  modalEyebrow: { fontSize: 11, letterSpacing: 2, fontWeight: "800" },
  modalTitle: {
    fontSize: 35,
    fontWeight: "800",
    letterSpacing: -1.4,
    marginTop: 5,
  },
  modalCountry: { fontSize: 14, marginTop: 1 },
  modalDescription: { fontSize: 15, lineHeight: 24, marginTop: 19 },
  modalFacts: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    flexDirection: "row",
    gap: 40,
    marginTop: 23,
    paddingVertical: 17,
  },
  factLabel: { fontSize: 10, fontWeight: "800", letterSpacing: 1.5 },
  factValue: { fontSize: 14, fontWeight: "700", marginTop: 5 },
  highlightsTitle: {
    fontSize: 18,
    fontWeight: "800",
    marginTop: 22,
    marginBottom: 9,
  },
  highlightRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 7,
  },
  highlightNumber: { fontSize: 12, fontWeight: "800" },
  highlightText: { fontSize: 14 },
  modalSave: {
    borderRadius: 100,
    alignItems: "center",
    paddingVertical: 14,
    marginTop: 22,
  },
  modalSaveText: { fontSize: 14, fontWeight: "800" },
});
