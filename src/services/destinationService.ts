import type { Destination } from "@/types/destination";

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const MIN_QUERY_LENGTH = 3;
const MAX_RESULTS = 10;

/** One raw result from Open-Meteo. Nothing is guaranteed until it is checked. */
type GeocodingResult = {
  id?: unknown;
  name?: unknown;
  latitude?: unknown;
  longitude?: unknown;
  country?: unknown;
  country_code?: unknown;
  admin1?: unknown;
  timezone?: unknown;
};

/** Open-Meteo leaves out `results` when nothing matches. */
type GeocodingResponse = {
  results?: unknown;
};

function isObject(value: unknown): value is object {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isCoordinate(value: unknown, limit: number): value is number {
  return typeof value === "number" && Math.abs(value) <= limit;
}

function optionalText(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value : undefined;
}

/** Returns null when a required field is missing or invalid. */
function toDestination(value: unknown): Destination | null {
  if (!isObject(value)) return null;

  const result: GeocodingResult = value;
  const { id, latitude, longitude } = result;
  const name = optionalText(result.name);

  if (
    typeof id !== "number" ||
    !name ||
    !isCoordinate(latitude, 90) ||
    !isCoordinate(longitude, 180)
  ) {
    return null;
  }

  return {
    id,
    name,
    latitude,
    longitude,
    country: optionalText(result.country),
    countryCode: optionalText(result.country_code),
    region: optionalText(result.admin1),
    timezone: optionalText(result.timezone),
  };
}

/**
 * Finds destinations by name using the Open-Meteo Geocoding API.
 *
 * Returns an empty array when nothing matches, or when the trimmed query is
 * shorter than three characters (no request is sent in that case).
 *
 * @throws {Error} If the request fails or the response is invalid, so a screen
 * can tell a failed search from an empty one and offer a retry.
 */
export async function searchDestinations(
  query: string
): Promise<Destination[]> {
  const name = query.trim();
  if (name.length < MIN_QUERY_LENGTH) return [];

  const url = `${GEOCODING_URL}?name=${encodeURIComponent(name)}&count=${MAX_RESULTS}&language=en&format=json`;

  let response: Response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error(
      "Could not reach the destination search. Check your connection and try again."
    );
  }

  if (!response.ok) {
    throw new Error(`Destination search failed (status ${response.status}).`);
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new Error("Destination search returned an unreadable response.");
  }

  if (!isObject(data)) {
    throw new Error("Destination search returned an invalid response.");
  }

  const { results }: GeocodingResponse = data;
  if (results === undefined) return [];
  if (!Array.isArray(results)) {
    throw new Error("Destination search returned an invalid response.");
  }

  const destinations = results
    .map(toDestination)
    .filter((destination) => destination !== null);

  // Results came back but none were usable: that is a failure, not "no matches".
  if (results.length > 0 && destinations.length === 0) {
    throw new Error("Destination search returned no valid destinations.");
  }

  return destinations;
}
