import { Link, type Href } from "expo-router";
import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { useState, type ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

import type { ProfilePalette } from "./palette";

type Props = {
  icon: SymbolViewProps["name"];
  title: string;
  description: string;
  colors: ProfilePalette;
  /** Opens another route. */
  href?: Href;
  /** Runs an action on this screen. */
  onPress?: () => void;
  /** A control (switch, segmented choice) shown at the end of the row instead of a chevron. */
  control?: ReactNode;
  /** Text revealed under the row while `expanded` is true. */
  note?: string;
  expanded?: boolean;
};

const chevron: SymbolViewProps["name"] = {
  ios: "chevron.right",
  android: "chevron_right",
  web: "chevron_right",
};
const expandMore: SymbolViewProps["name"] = {
  ios: "chevron.down",
  android: "expand_more",
  web: "expand_more",
};
const expandLess: SymbolViewProps["name"] = {
  ios: "chevron.up",
  android: "expand_less",
  web: "expand_less",
};

export function ProfileRow({
  icon,
  title,
  description,
  colors,
  href,
  onPress,
  control,
  note,
  expanded = false,
}: Props) {
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const trailingIcon = note ? (expanded ? expandLess : expandMore) : chevron;

  const content = (
    <>
      <SymbolView name={icon} size={22} tintColor={colors.accent} />
      <View style={styles.text}>
        <Text style={[styles.title, { color: colors.ink }]}>{title}</Text>
        <Text style={[styles.description, { color: colors.muted }]}>
          {description}
        </Text>
      </View>
      {control ?? (
        <SymbolView name={trailingIcon} size={22} tintColor={colors.muted} />
      )}
    </>
  );

  if (control) {
    return (
      <View style={[styles.row, { backgroundColor: colors.surface }]}>
        {content}
      </View>
    );
  }

  // One flattened style object: <Link asChild> merges its own style into the
  // child and rejects style arrays and style functions.
  const row = (
    <Pressable
      accessibilityRole={href ? "link" : "button"}
      accessibilityState={note ? { expanded } : undefined}
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={StyleSheet.flatten([
        styles.row,
        {
          backgroundColor: pressed || hovered ? colors.pale : colors.surface,
        },
        focused && [styles.focused, { outlineColor: colors.accent }],
      ])}
    >
      {content}
    </Pressable>
  );

  return (
    <View style={{ backgroundColor: colors.surface }}>
      {href ? (
        <Link href={href} asChild>
          {row}
        </Link>
      ) : (
        row
      )}
      {note && expanded && (
        <Animated.View
          entering={FadeIn.duration(200)}
          accessibilityLiveRegion="polite"
          style={styles.noteWrap}
        >
          <Text style={[styles.note, { color: colors.ink }]}>{note}</Text>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    minHeight: 72,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  focused: {
    outlineWidth: 2,
    outlineStyle: "solid",
    outlineOffset: -2,
  },
  text: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: "700",
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  noteWrap: {
    paddingLeft: 54,
    paddingRight: 18,
    paddingBottom: 18,
  },
  note: {
    fontSize: 14,
    lineHeight: 21,
  },
});
