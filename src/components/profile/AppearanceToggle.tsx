import { Pressable, StyleSheet, Text, View } from "react-native";

import { useThemeMode } from "@/context/theme-mode";

import type { ProfilePalette } from "./palette";

const options = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
] as const;

// Uses the app-wide theme switch, so the choice applies to every screen.
export function AppearanceToggle({ colors }: { colors: ProfilePalette }) {
  const { colorMode, toggleColorMode } = useThemeMode();

  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel="Appearance"
      style={[styles.track, { backgroundColor: colors.pale }]}
    >
      {options.map((option) => {
        const selected = colorMode === option.value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            onPress={() => {
              if (!selected) toggleColorMode();
            }}
            style={({ pressed }) => [
              styles.option,
              selected && { backgroundColor: colors.accent },
              pressed && !selected && styles.pressed,
            ]}
          >
            <Text
              style={[
                styles.label,
                { color: selected ? colors.onAccent : colors.ink },
              ]}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: "row",
    borderRadius: 100,
    padding: 3,
  },
  option: {
    minWidth: 60,
    minHeight: 38,
    paddingHorizontal: 14,
    borderRadius: 100,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    fontSize: 14,
    fontWeight: "800",
  },
});
