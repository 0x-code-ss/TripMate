import type { ReactNode } from "react";
import { StyleSheet, Text, View, type ViewProps } from "react-native";

import type { ProfilePalette } from "./palette";

type Props = {
  title: string;
  colors: ProfilePalette;
  children: ReactNode;
  onLayout?: ViewProps["onLayout"];
  style?: ViewProps["style"];
};

export function ProfileSection({ title, colors, children, onLayout, style }: Props) {
  return (
    <View style={[styles.section, style]} onLayout={onLayout}>
      <Text accessibilityRole="header" style={[styles.title, { color: colors.ink }]}>
        {title}
      </Text>
      {/* Rows sit 2px apart so the page colour separates them, no divider lines. */}
      <View style={styles.rows}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 40,
  },
  title: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
    marginBottom: 14,
  },
  rows: {
    borderRadius: 18,
    overflow: "hidden",
    gap: 2,
  },
});
