import { mockPlaces } from "@/features/places/mockPlaces";

export const mockDestinations = mockPlaces.filter(
  (place) =>
    place.category === "Attractions" ||
    place.category === "Parks" ||
    place.category === "Museums"
);

export function searchDestinations(query: string) {
  const term = query.trim().toLowerCase();

  return mockDestinations.filter((destination) =>
    [destination.name, destination.location, destination.category]
      .some((value) => value.toLowerCase().includes(term))
  );
}

export type HomeTrip = {
  id: string;
  destination: string;
  dates: string;
  status: "Upcoming" | "Completed";
};

export const mockHomeTrips: HomeTrip[] = [
  {
    id: "trip-1",
    destination: "Historic Quarter",
    dates: "Jan 10 - 12, 2027",
    status: "Upcoming",
  },
  {
    id: "trip-2",
    destination: "Riverside",
    dates: "Dec 5 - 7, 2026",
    status: "Completed",
  },
];
