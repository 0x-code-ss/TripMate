import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { HomeColors } from "./theme";

type Props = {
  title: string;
  subtitle: string;
  icon: string;
  colors: HomeColors;
  onPress: () => void;
};

export function QuickAction({
  title,
  subtitle,
  icon,
  colors,
  onPress,
}: Props) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: hovered ? colors.pale : colors.surface,
          borderColor:
            hovered || focused ? colors.accent : colors.border,
          transform: [
            { scale: pressed ? 0.98 : 1 },
            { translateY: hovered ? -3 : 0 },
          ],
        },
      ]}
    >
      <View style={[styles.icon, { backgroundColor: colors.pale }]}>
        <Text style={{ color: colors.accent, fontSize: 24 }}>
          {icon}
        </Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={[styles.title, { color: colors.ink }]}>
          {title}
        </Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>
          {subtitle}
        </Text>
      </View>

      <Text style={{ color: colors.accent, fontSize: 22 }}>→</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 92,
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  icon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 16,
    fontWeight: "800",
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 18,
    marginTop: 4,
  },
});
