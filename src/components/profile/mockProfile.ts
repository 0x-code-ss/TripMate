// Sample profile for the Profile screen. TripMate has no accounts yet, so this
// stands in for the signed-in traveller until authentication exists.
export type Profile = {
  name: string;
  homeBase: string;
  currency: {
    code: string;
    name: string;
    symbol: string;
  };
};

export const mockProfile: Profile = {
  name: "Aarav Mehta",
  homeBase: "Prayagraj, India",
  currency: {
    code: "INR",
    name: "Indian rupees",
    symbol: "₹",
  },
};

export function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}
