
export type PlaceCategory =
  | 'Hotels'
  | 'Restaurants'
  | 'Cafes'
  | 'Attractions'
  | 'Parks'
  | 'Museums';

export interface Place {
  id: string;
  name: string;
  category: PlaceCategory;
  location: string;
  image?: string;
}

export const mockPlaces: Place[] = [
  {
    id: '1',
    name: 'Mountain View Resort',
    category: 'Hotels',
    location: 'Manali, Himachal Pradesh',
  },
  {
    id: '2',
    name: 'The Food Junction',
    category: 'Restaurants',
    location: 'Delhi, India',
  },
  {
    id: '3',
    name: 'Coffee Corner',
    category: 'Cafes',
    location: 'Jaipur, Rajasthan',
  },
  {
    id: '4',
    name: 'India Gate',
    category: 'Attractions',
    location: 'New Delhi, India',
  },
  {
    id: '5',
    name: 'Central Park',
    category: 'Parks',
    location: 'New York, USA',
  },
  {
    id: '6',
    name: 'National Museum',
    category: 'Museums',
    location: 'New Delhi, India',
  },
  {
    id: '7',
    name: 'Ocean Breeze Hotel',
    category: 'Hotels',
    location: 'Goa, India',
  },
  {
    id: '8',
    name: 'Green Leaf Cafe',
    category: 'Cafes',
    location: 'Bangalore, India',
  },
];
