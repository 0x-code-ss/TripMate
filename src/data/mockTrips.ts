export type TripStatus = "Confirmed" | "Planning" | "Completed";

export type TripCategory = "upcoming" | "past";

export type Trip = {
  id: string;
  destination: string;
  location: string;
  dates: string;
  duration: string;
  status: TripStatus;
  category: TripCategory;
  description: string;
  highlights: string[];
  image: number;
};

export const mockTrips: Trip[] = [
  {
    id: "trip-kyoto-spring",
    destination: "Kyoto & Nara Escape",
    location: "Kyoto, Japan",
    dates: "Mar 18 - Mar 24, 2027",
    duration: "6 nights",
    status: "Confirmed",
    category: "upcoming",
    description:
      "Quiet morning temple walks, cedar forest trails, and neighborhood tea houses across Higashiyama.",
    highlights: [
      "Fushimi Inari sunrise hike",
      "Arashiyama bamboo grove & river walk",
      "Nara deer park day trip",
    ],
    image: require("@/assets/images/places/park.jpg"),
  },
  {
    id: "trip-lisbon-coast",
    destination: "Lisbon & Sintra Coast",
    location: "Lisbon, Portugal",
    dates: "May 09 - May 14, 2027",
    duration: "5 nights",
    status: "Planning",
    category: "upcoming",
    description:
      "Hillside trams, tiled old-town alleys, and a slow coastal loop out to Sintra and Cascais.",
    highlights: [
      "Alfama viewpoints & tram 28",
      "Sintra palace gardens",
      "Riverside coffee stops in Belem",
    ],
    image: require("@/assets/images/places/attraction.jpg"),
  },
  {
    id: "trip-coorg-retreat",
    destination: "Coorg Coffee Trails",
    location: "Kodagu, India",
    dates: "Jan 22 - Jan 25, 2027",
    duration: "3 nights",
    status: "Confirmed",
    category: "upcoming",
    description:
      "Misty estate stays, slow filter coffee mornings, and short ridge treks away from city noise.",
    highlights: [
      "Estate walk & roasting session",
      "Abbey Falls morning visit",
      "Sunset viewpoint at Raja's Seat",
    ],
    image: require("@/assets/images/places/cafe.jpg"),
  },
  {
    id: "trip-florence-art",
    destination: "Florence Art & Food",
    location: "Florence, Italy",
    dates: "Oct 11 - Oct 16, 2026",
    duration: "5 nights",
    status: "Completed",
    category: "past",
    description:
      "Galleries by morning, Oltrarno trattorias by evening, and golden-hour walks along the Arno.",
    highlights: [
      "Uffizi Gallery early entry",
      "Piazzale Michelangelo sunset",
      "Mercato Centrale tasting loop",
    ],
    image: require("@/assets/images/places/museum.jpg"),
  },
  {
    id: "trip-pondicherry-weekend",
    destination: "Pondicherry Slow Weekend",
    location: "Puducherry, India",
    dates: "Aug 14 - Aug 17, 2026",
    duration: "3 nights",
    status: "Completed",
    category: "past",
    description:
      "Breezy promenade walks, White Town bakeries, and quiet afternoons by the bay.",
    highlights: [
      "Promenade sunrise walk",
      "White Town cycling route",
      "Courtyard dinner in French Quarter",
    ],
    image: require("@/assets/images/places/hotel.jpg"),
  },
  {
    id: "trip-istanbul-bosphorus",
    destination: "Istanbul Bosphorus Loop",
    location: "Istanbul, Turkey",
    dates: "Apr 03 - Apr 08, 2026",
    duration: "5 nights",
    status: "Completed",
    category: "past",
    description:
      "Ferry rides between continents, spice market stops, and late-night dinners overlooking the water.",
    highlights: [
      "Kadikoy ferry crossing",
      "Historic peninsula walk",
      "Karakoy rooftop dinner",
    ],
    image: require("@/assets/images/places/restaurant.jpg"),
  },
];
