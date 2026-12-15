import { useRef, useState, useSyncExternalStore } from "react";
import {
  Platform,
  ScrollView,
  type ScrollViewInstance,
  StyleSheet,
  Switch,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppearanceToggle } from "@/components/profile/AppearanceToggle";
import { mockProfile } from "@/components/profile/mockProfile";
import { profilePalette } from "@/components/profile/palette";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { ProfileRow } from "@/components/profile/ProfileRow";
import { ProfileSection } from "@/components/profile/ProfileSection";
import { useThemeMode } from "@/context/theme-mode";

type Note = "about" | "help";

// Same hydration guard as the Explore screen: on web the first render happens on
// the server, which can't know the visitor's colour mode.
const subscribe = () => () => {};
const onClient = () => true;
const onServer = () => false;

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { colorMode } = useThemeMode();
  const colors = profilePalette[colorMode];
  const hydrated = useSyncExternalStore(subscribe, onClient, onServer);
  const [openNote, setOpenNote] = useState<Note | null>(null);
  const scrollRef = useRef<ScrollViewInstance>(null);
  const columnY = useRef(0);
  const settingsY = useRef(0);
  const isWide = width >= 760;
  // From laptop width the two groups sit side by side, like Explore's card grid.
  const twoColumns = width >= 1024;

  const toggleNote = (note: Note) =>
    setOpenNote((current) => (current === note ? null : note));

  const scrollToSettings = () =>
    scrollRef.current?.scrollTo({
      y: Math.max(0, columnY.current + settingsY.current - 16),
      animated: true,
    });

  if (!hydrated) {
    return <View style={[styles.screen, { backgroundColor: colors.background }]} />;
  }

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={{ paddingBottom: insets.bottom + 112 }}
      >
        <ProfileHeader
          profile={mockProfile}
          colors={colors}
          topInset={Platform.OS === "web" ? 0 : insets.top}
          isWide={isWide}
        />

        <View
          style={[styles.column, twoColumns && styles.columnWide]}
          onLayout={(event) => {
            columnY.current = event.nativeEvent.layout.y;
          }}
        >
          <ProfileSection
            title="Account"
            colors={colors}
            style={twoColumns && styles.half}
          >
            <ProfileRow
              icon={{ ios: "map.fill", android: "map", web: "map" }}
              title="My Trips"
              description="Your planned and past trips"
              href="/trips"
              colors={colors}
            />
            <ProfileRow
              icon={{ ios: "bookmark.fill", android: "bookmark", web: "bookmark" }}
              title="Saved Places"
              description="Places you bookmark while exploring"
              href="/saved"
              colors={colors}
            />
            <ProfileRow
              icon={{ ios: "gearshape.fill", android: "settings", web: "settings" }}
              title="Settings"
              description="Notifications, appearance and help"
              onPress={scrollToSettings}
              colors={colors}
            />
            <ProfileRow
              icon={{ ios: "info.circle.fill", android: "info", web: "info" }}
              title="About TripMate"
              description="What TripMate is and who builds it"
              onPress={() => toggleNote("about")}
              note="Coming in a later version: what TripMate does, the open data behind it, and the people building it."
              expanded={openNote === "about"}
              colors={colors}
            />
          </ProfileSection>

          <ProfileSection
            title="Settings"
            colors={colors}
            style={twoColumns && styles.half}
            onLayout={(event) => {
              settingsY.current = event.nativeEvent.layout.y;
            }}
          >
            <ProfileRow
              icon={{ ios: "bell.fill", android: "notifications", web: "notifications" }}
              title="Notifications"
              description="Trip reminders arrive in a later version"
              colors={colors}
              control={
                <Switch
                  value={false}
                  disabled
                  accessibilityLabel="Notifications, not available yet"
                  trackColor={{ false: colors.track, true: colors.accent }}
                  thumbColor={colors.surface}
                  style={styles.disabledSwitch}
                />
              }
            />
            <ProfileRow
              icon={{
                ios: "circle.lefthalf.filled",
                android: "contrast",
                web: "contrast",
              }}
              title="Appearance"
              description="Light or dark, across the app"
              colors={colors}
              control={<AppearanceToggle colors={colors} />}
            />
            <ProfileRow
              icon={{
                ios: "questionmark.circle.fill",
                android: "help",
                web: "help",
              }}
              title="Help and Support"
              description="Guides and a way to reach the team"
              onPress={() => toggleNote("help")}
              note="Coming in a later version: guides for planning a trip and a way to contact the TripMate team."
              expanded={openNote === "help"}
              colors={colors}
            />
          </ProfileSection>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  // Same page width and margins as the Explore screen.
  column: {
    width: "100%",
    maxWidth: 1180,
    alignSelf: "center",
    paddingHorizontal: 24,
  },
  columnWide: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 32,
  },
  half: {
    flex: 1,
  },
  disabledSwitch: {
    opacity: 0.75,
  },
});
