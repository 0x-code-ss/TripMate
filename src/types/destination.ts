/** A place returned by destination search, in the shape the app uses. */
export type Destination = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  countryCode?: string;
  region?: string;
  timezone?: string;
};
