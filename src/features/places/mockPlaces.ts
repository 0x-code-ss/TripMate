<<<<<<< HEAD

export type PlaceCategory =
  | 'Hotels'
  | 'Restaurants'
  | 'Cafes'
  | 'Attractions'
  | 'Parks'
  | 'Museums';

export interface Place {
=======
export const categories = [
  "All",
  "Hotels",
  "Restaurants",
  "Cafes",
  "Attractions",
  "Parks",
  "Museums",
] as const;
export type PlaceCategory = Exclude<(typeof categories)[number], "All">;
export type Place = {
>>>>>>> origin/codex/animated-explore-screen
  id: string;
  name: string;
  category: PlaceCategory;
  location: string;
<<<<<<< HEAD
}

export const mockPlaces: Place[] = [
  { id: '1', name: 'Mountain View Resort', category: 'Hotels', location: 'Manali, Himachal Pradesh' },
  { id: '2', name: 'The Food Junction', category: 'Restaurants', location: 'Delhi, India' },
  { id: '3', name: 'Coffee Corner', category: 'Cafes', location: 'Jaipur, Rajasthan' },
  { id: '4', name: 'India Gate', category: 'Attractions', location: 'New Delhi, India' },
  { id: '5', name: 'Central Park', category: 'Parks', location: 'New York, USA' },
  { id: '6', name: 'National Museum', category: 'Museums', location: 'New Delhi, India' },
  { id: '7', name: 'Ocean Breeze Hotel', category: 'Hotels', location: 'Goa, India' },
  { id: '8', name: 'Green Leaf Cafe', category: 'Cafes', location: 'Bangalore, India' },
=======
  image: number;
  description: string;
};

// Fictional sample places for the Explore UI. Replace this array with API results later.
export const mockPlaces: Place[] = [
  {
    id: "hotel-fern",
    name: "The Fern Hotel",
    category: "Hotels",
    location: "Central District",
    image: require("@/assets/images/places/hotel.jpg"),
    description: "A quiet place to pause between days of exploring.",
  },
  {
    id: "restaurant-olive",
    name: "Olive Table",
    category: "Restaurants",
    location: "Old Town",
    image: require("@/assets/images/places/restaurant.jpg"),
    description: "A warm spot for a long, unhurried meal.",
  },
  {
    id: "cafe-sunday",
    name: "Sunday Coffee",
    category: "Cafes",
    location: "Market Street",
    image: require("@/assets/images/places/cafe.jpg"),
    description: "Your next favorite corner for a coffee break.",
  },
  {
    id: "attraction-lookout",
    name: "Old Town Lookout",
    category: "Attractions",
    location: "Historic Quarter",
    image: require("@/assets/images/places/attraction.jpg"),
    description: "Take in the city from a different point of view.",
  },
  {
    id: "park-riverside",
    name: "Riverside Park",
    category: "Parks",
    location: "Riverside",
    image: require("@/assets/images/places/park.jpg"),
    description: "A little green space to slow the day down.",
  },
  {
    id: "museum-city",
    name: "The City Museum",
    category: "Museums",
    location: "Arts District",
    image: require("@/assets/images/places/museum.jpg"),
    description: "Stories and objects that bring the city to life.",
  },
  {
    id: "cafe-garden",
    name: "Garden Room Café",
    category: "Cafes",
    location: "North Quarter",
    image: require("@/assets/images/places/cafe.jpg"),
    description: "A leafy retreat for a midday break.",
  },
  {
    id: "park-hill",
    name: "Hilltop Gardens",
    category: "Parks",
    location: "North Hill",
    image: require("@/assets/images/places/park.jpg"),
    description: "Open paths and room to wander.",
  },
>>>>>>> origin/codex/animated-explore-screen
];
