import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { StyleSheet, Text, View } from "react-native";

import { getInitials, type Profile } from "./mockProfile";
import type { ProfilePalette } from "./palette";

type Props = {
  profile: Profile;
  colors: ProfilePalette;
  topInset: number;
  isWide: boolean;
};

function Fact({
  icon,
  text,
  colors,
}: {
  icon: SymbolViewProps["name"];
  text: string;
  colors: ProfilePalette;
}) {
  return (
    <View style={styles.fact}>
      <SymbolView name={icon} size={18} tintColor={colors.bandMuted} />
      <Text style={[styles.factText, { color: colors.bandInk }]}>{text}</Text>
    </View>
  );
}

export function ProfileHeader({ profile, colors, topInset, isWide }: Props) {
  const { currency } = profile;

  return (
    <View
      style={[
        styles.band,
        isWide && styles.bandWide,
        { backgroundColor: colors.band, paddingTop: topInset + (isWide ? 36 : 32) },
      ]}
    >
      <View style={[styles.inner, isWide && styles.innerWide]}>
        <View
          style={[
            styles.avatar,
            isWide && styles.avatarWide,
            { backgroundColor: colors.avatar },
          ]}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          <Text
            style={[
              styles.initials,
              isWide && styles.initialsWide,
              { color: colors.avatarInk },
            ]}
          >
            {getInitials(profile.name)}
          </Text>
        </View>

        <View style={styles.details}>
          <Text
            accessibilityRole="header"
            style={[styles.name, isWide && styles.nameWide, { color: colors.bandInk }]}
          >
            {profile.name}
          </Text>
          <View style={styles.facts}>
            <Fact
              icon={{ ios: "mappin.and.ellipse", android: "home_pin", web: "home_pin" }}
              text={profile.homeBase}
              colors={colors}
            />
            <Fact
              icon={{
                ios: "indianrupeesign",
                android: "currency_rupee",
                web: "currency_rupee",
              }}
              text={`Budgets in ${currency.name} (${currency.symbol})`}
              colors={colors}
            />
          </View>
          <Text style={[styles.note, { color: colors.bandMuted }]}>
            Sample profile. Accounts arrive in a later version.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  band: {
    width: "100%",
    paddingHorizontal: 24,
    paddingBottom: 36,
  },
  bandWide: {
    paddingBottom: 32,
  },
  // 1132 = Explore's 1180px page minus its 24px margins, so the left edges line up.
  inner: {
    width: "100%",
    maxWidth: 1132,
    alignSelf: "center",
    gap: 20,
  },
  innerWide: {
    flexDirection: "row",
    alignItems: "center",
    gap: 24,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarWide: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  initials: {
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  initialsWide: {
    fontSize: 28,
  },
  details: {
    flexShrink: 1,
  },
  name: {
    fontSize: 40,
    lineHeight: 46,
    fontWeight: "800",
    letterSpacing: -1.5,
  },
  nameWide: {
    fontSize: 44,
    lineHeight: 50,
    letterSpacing: -1.7,
  },
  facts: {
    marginTop: 14,
    gap: 8,
  },
  fact: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  factText: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: "600",
    flexShrink: 1,
  },
  note: {
    marginTop: 16,
    fontSize: 14,
    lineHeight: 20,
  },
});
