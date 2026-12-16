import { Pressable, StyleSheet, Text, View } from "react-native";
import type { PlaceThemeColors } from "@/features/places/placeTheme";

type Props = {
  colors: PlaceThemeColors;
  onBack: () => void;
};

export function PlaceNotFound({ colors, onBack }: Props) {
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <Text style={[styles.icon, { color: colors.accent }]}>!</Text>
      <Text style={[styles.title, { color: colors.ink }]}>Place not found</Text>
      <Text style={[styles.body, { color: colors.muted }]}>
        We could not find this place. It may have been removed, or the link is
        no longer valid.
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back to Explore"
        onPress={onBack}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: colors.accent, opacity: pressed ? 0.8 : 1 },
        ]}
      >
        <Text style={[styles.buttonText, { color: colors.background }]}>
          Back to Explore
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 28,
    paddingVertical: 40,
    paddingHorizontal: 24,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: "center",
  },
  icon: {
    fontSize: 28,
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 6,
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
    maxWidth: 320,
    marginBottom: 20,
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 999,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "700",
  },
});
