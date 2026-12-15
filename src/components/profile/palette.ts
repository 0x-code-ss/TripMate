// Colours for the Profile screen, taken from the Explore screen (src/app/explore.tsx)
// so both screens read as one app in light and dark mode.
export type ProfilePalette = {
  background: string;
  surface: string;
  ink: string;
  muted: string;
  accent: string;
  onAccent: string;
  pale: string;
  track: string;
  band: string;
  bandInk: string;
  bandMuted: string;
  avatar: string;
  avatarInk: string;
};

export const profilePalette: Record<"light" | "dark", ProfilePalette> = {
  light: {
    background: "#F7F8F5",
    surface: "#FFFFFF",
    ink: "#18302E",
    // A shade darker than Explore's #687B76 so 14px text stays above 4.5:1 on white.
    muted: "#5E716B",
    accent: "#157367",
    onAccent: "#FFFFFF",
    pale: "#EAF4EF",
    track: "#D5E2DC",
    band: "#157367",
    bandInk: "#FFFFFF",
    bandMuted: "#E3F2EC",
    avatar: "#EAF4EF",
    avatarInk: "#157367",
  },
  dark: {
    background: "#111D1B",
    surface: "#1C2B28",
    ink: "#F5F8F3",
    muted: "#A9BAB3",
    accent: "#8ED5BD",
    onAccent: "#111D1B",
    pale: "#294139",
    track: "#4A5F57",
    band: "#294139",
    bandInk: "#F5F8F3",
    bandMuted: "#C9D8D1",
    avatar: "#8ED5BD",
    avatarInk: "#111D1B",
  },
};
