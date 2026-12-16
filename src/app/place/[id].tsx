import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PlaceNotFound } from "@/components/place/PlaceNotFound";
import { useThemeMode } from "@/context/theme-mode";
import { mockPlaces } from "@/features/places/mockPlaces";
import { placeTheme } from "@/features/places/placeTheme";
import { toggleSavedPlace, useIsPlaceSaved } from "@/features/places/savedPlaces";

export default function PlaceDetailsScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const placeId = Array.isArray(id) ? id[0] : id;
  const place = mockPlaces.find((item) => item.id === placeId);

  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { colorMode, toggleColorMode } = useThemeMode();
  const colors = placeTheme[colorMode];
  const saved = useIsPlaceSaved(place?.id);
  // The screen is reused when the ID changes, so keep the failure tied to the place.
  const [failedImageId, setFailedImageId] = useState<string | null>(null);
  const imageError = place != null && failedImageId === place.id;

  // Tabs have no stack to pop, so router.back() would land on the first tab.
  const handleBack = () => {
    router.navigate("/explore");
  };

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
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back to Explore"
            onPress={handleBack}
            style={({ pressed }) => [
              styles.backButton,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                opacity: pressed ? 0.75 : 1,
              },
            ]}
          >
            <Text style={[styles.backButtonText, { color: colors.ink }]}>
              ← Back
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="switch"
            accessibilityLabel="Dark mode"
            accessibilityState={{ checked: colorMode === "dark" }}
            onPress={toggleColorMode}
            style={({ pressed }) => [
              styles.modeToggle,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                opacity: pressed ? 0.75 : 1,
              },
            ]}
          >
            <Text style={[styles.modeToggleText, { color: colors.ink }]}>
              {colorMode === "dark" ? "☾ Dark" : "☀ Light"}
            </Text>
          </Pressable>
        </View>

        {!place ? (
          <PlaceNotFound colors={colors} onBack={handleBack} />
        ) : (
          <View style={styles.content}>
            <View
              style={[
                styles.heroImageWrap,
                {
                  height: width >= 760 ? 360 : 250,
                  backgroundColor: colors.pale,
                  borderColor: colors.border,
                },
              ]}
            >
              {!imageError ? (
                <Image
                  source={place.image}
                  style={StyleSheet.absoluteFill}
                  contentFit="cover"
                  transition={250}
                  onError={() => setFailedImageId(place.id)}
                />
              ) : (
                <View style={styles.placeholder}>
                  <Text style={[styles.placeholderIcon, { color: colors.accent }]}>
                    ✳
                  </Text>
                  <Text style={[styles.placeholderText, { color: colors.muted }]}>
                    {place.name}
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.headerRow}>
              <View style={styles.headerText}>
                <View
                  style={[
                    styles.categoryPill,
                    { backgroundColor: colors.pale, borderColor: colors.border },
                  ]}
                >
                  <Text style={[styles.categoryText, { color: colors.accent }]}>
                    {place.category.toUpperCase()}
                  </Text>
                </View>
                <Text style={[styles.title, { color: colors.ink }]}>
                  {place.name}
                </Text>
                <Text style={[styles.location, { color: colors.muted }]}>
                  ⌖ {place.location}
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel={saved ? "Unsave place" : "Save place"}
                accessibilityState={{ selected: saved }}
                onPress={() => toggleSavedPlace(place.id)}
                style={({ pressed }) => [
                  styles.saveButton,
                  {
                    backgroundColor: saved ? colors.accent : colors.surface,
                    borderColor: saved ? colors.accent : colors.border,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.saveButtonText,
                    { color: saved ? colors.background : colors.ink },
                  ]}
                >
                  {saved ? "♥ Saved" : "♡ Save"}
                </Text>
              </Pressable>
            </View>

            <View
              style={[
                styles.card,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.sectionLabel, { color: colors.accent }]}>
                ABOUT
              </Text>
              <Text style={[styles.description, { color: colors.ink }]}>
                {place.description}
              </Text>
            </View>

            <View
              style={[
                styles.card,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.sectionLabel, { color: colors.accent }]}>
                DETAILS
              </Text>
              <View style={styles.metaGrid}>
                <View
                  style={[
                    styles.metaItem,
                    { backgroundColor: colors.background, borderColor: colors.border },
                  ]}
                >
                  <Text style={[styles.metaLabel, { color: colors.muted }]}>
                    Category
                  </Text>
                  <Text style={[styles.metaValue, { color: colors.ink }]}>
                    {place.category}
                  </Text>
                </View>

                <View
                  style={[
                    styles.metaItem,
                    { backgroundColor: colors.background, borderColor: colors.border },
                  ]}
                >
                  <Text style={[styles.metaLabel, { color: colors.muted }]}>
                    Location
                  </Text>
                  <Text style={[styles.metaValue, { color: colors.ink }]}>
                    {place.location}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    width: "100%",
    maxWidth: 880,
    alignSelf: "center",
    paddingHorizontal: 24,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 28,
  },
  backButton: {
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  backButtonText: {
    fontSize: 13,
    fontWeight: "700",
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
  content: {
    gap: 20,
  },
  heroImageWrap: {
    width: "100%",
    borderRadius: 22,
    borderWidth: 1,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  placeholder: {
    alignItems: "center",
    gap: 8,
  },
  placeholderIcon: {
    fontSize: 28,
  },
  placeholderText: {
    fontSize: 14,
    fontWeight: "600",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 16,
    flexWrap: "wrap",
  },
  headerText: {
    flex: 1,
    minWidth: 220,
  },
  categoryPill: {
    alignSelf: "flex-start",
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginBottom: 10,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  title: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: "800",
    letterSpacing: -1,
  },
  location: {
    fontSize: 15,
    marginTop: 6,
  },
  saveButton: {
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 18,
    paddingVertical: 11,
    marginTop: 4,
  },
  saveButtonText: {
    fontSize: 13,
    fontWeight: "800",
  },
  card: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 22,
    gap: 10,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.8,
  },
  description: {
    fontSize: 16,
    lineHeight: 25,
  },
  metaGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 4,
  },
  metaItem: {
    flex: 1,
    minWidth: 160,
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    gap: 4,
  },
  metaLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
  metaValue: {
    fontSize: 15,
    fontWeight: "700",
  },
});
