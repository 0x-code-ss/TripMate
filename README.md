# TripMate — Open-Source Travel Planner

> Discover destinations. Explore places. Plan better journeys.

TripMate is an open-source mobile travel-planning application developed under OpenCode, GeekHaven, IIITA.

The goal is to build an application that allows users to discover destinations, explore nearby places, check weather conditions, save interesting locations, create day-wise travel itineraries, track expenses, and manage packing lists.

This project is designed as a collaborative development opportunity for students, including beginners who want practical experience with React Native, Expo, TypeScript, API integration, Git, and open-source contribution.

**Repository:** https://github.com/opencodeiiita/TripMate

---

## 1. Project Overview

Imagine a user planning a trip to Goa.

Using TripMate, the user should be able to:

1. Search for Goa as a destination.
2. Select the correct location from search results.
3. Explore nearby hotels, restaurants, cafes, parks, museums, and attractions.
4. View details of a selected place.
5. Save interesting places for later.
6. Check current weather and a short forecast.
7. Create a trip with dates and an optional budget.
8. Organize activities into a day-wise itinerary.
9. Track travel expenses.
10. Maintain a packing checklist.

The application should make these activities accessible through one simple interface.

### Project Principles

- **Beginner-friendly:** Issues should be understandable and independently actionable.
- **Free/open-data first:** Avoid mandatory paid API keys for the initial MVP.
- **Honest data:** Never invent ratings, prices, availability, phone numbers, opening hours, or images.
- **Small pull requests:** Each issue should produce a reviewable change.
- **Accessible UI:** Support readable text, touch-friendly controls, and clear loading/error/empty states.
- **Documented assumptions:** External API data can be incomplete, unavailable, or outdated.

## 2. Project Scope

### Planned MVP Features

| Feature | Description |
|---|---|
| Destination Search | Search destinations and select geographic locations. |
| Nearby Places | Discover hotels, restaurants, cafes, parks, museums, and attractions. |
| Place Details | Display available information about selected places. |
| Saved Places | Bookmark places for later reference. |
| Weather | Display current weather and daily forecasts. |
| Interactive Map | Show destinations and nearby places using map markers. |
| Trip Creation | Create trips with destination, dates, and optional budget. |
| Day-wise Itinerary | Add, edit, delete, and organize activities by date. |
| Expense Tracking | Record expenses and calculate totals. |
| Packing Checklist | Add, check, and delete packing items. |
| Local Persistence | Retain trips and saved places after restarting the app. |

These are planned capabilities, not claims that they have already been implemented.

### MVP Non-Goals

The initial five-day sprint does not include:

- Hotel or flight booking.
- Live room availability or reservations.
- Guaranteed live travel fares.
- Payment processing.
- Guaranteed opening hours or ratings.
- Cloud synchronization across devices.
- Mandatory user authentication or backend infrastructure.

TripMate is a discovery and planning tool, not a booking marketplace.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| React Native | Cross-platform mobile application. |
| Expo | React Native development and build tooling. |
| TypeScript | Static typing and safer development. |
| Expo Router | File-based navigation. |
| Fetch API | External HTTP requests. |
| AsyncStorage | Local device data persistence. |
| Open-Meteo Geocoding | Destination search and coordinates. |
| Open-Meteo Forecast | Weather information. |
| OpenStreetMap | Geographic and place data. |
| Overpass API | Nearby point-of-interest queries. |
| MapLibre React Native | Interactive map rendering. |
| OpenFreeMap | Open map styles and tiles. |

## 4. Application Architecture

TripMate uses a service-based architecture.

Screens and components should focus on user interface and interaction. API requests, response parsing, and data normalization should be handled by service modules.

### Data Flow

```text
User
 |
 v
Destination Search
 |
 v
destinationService.ts
 |
 v
Open-Meteo Geocoding
 |
 v
Selected Destination
(name, latitude, longitude)
 |
 +----------------------+
 |                      |
 v                      v
weatherService.ts   placesService.ts
 |                      |
 v                      v
Open-Meteo           Overpass API
Forecast                 |
 |                       v
 v                  Normalized Places
Weather Data              |
 |                       |
 +-----------+-----------+
             |
             v
        Map Screen
             |
             v
    Trip Planner / Saved Places
       / Expenses / Packing
             |
             v
         AsyncStorage
```

### Architecture Rules

1. Keep API requests inside `services/`.
2. Keep shared TypeScript interfaces inside `types/`.
3. Keep UI components reusable.
4. Handle loading, error, empty, and success states.
5. Do not hard-code destination coordinates.
6. Validate external API responses.
7. Do not silently replace failed API responses with fake data.
8. Do not commit credentials or secrets.
9. Do not add a backend or paid service without maintainer approval.

A backend, Docker, Supabase, and PostgreSQL are not prerequisites for the first five days.

## 5. Suggested Repository Structure

```text
TripMate/
├── src/
│   └── app/              # Existing Expo Router routes
├── assets/               # Static assets
├── components/           # Reusable UI components
├── features/             # Feature-specific logic
│   ├── destinations/
│   ├── places/
│   ├── weather/
│   ├── trips/
│   ├── expenses/
│   └── packing/
├── services/             # API and storage services
├── types/                # TypeScript interfaces
├── constants/            # Shared configuration
├── hooks/                # Reusable hooks
├── store/                # Application state
├── utils/                # Helper functions
├── docs/                 # Additional documentation
├── .github/              # Issue and PR templates
├── app.json
├── package.json
├── tsconfig.json
├── README.md
├── INSTALLATION.md
└── CONTRIBUTING.md
```

This is the suggested target structure. Follow the existing repository structure and do not create competing navigation folders.

## 6. API Sources and Documentation

Contributors should read and test the relevant API documentation before implementing an integration.

### Open-Meteo Geocoding API

Purpose: Convert destination names into geographic locations and coordinates.

Documentation: https://open-meteo.com/en/docs/geocoding-api

Example request:

```text
https://geocoding-api.open-meteo.com/v1/search?name=Goa&count=5&language=en&format=json
```

Important response fields:

- `name`
- `latitude`
- `longitude`
- `country`
- `admin1`
- `timezone`

Implementation requirements:

- Support multiple matching destinations.
- Debounce requests by approximately 300–500 ms.
- Skip blank or very short queries.
- Preserve the selected location's coordinates.
- Handle loading, empty, and error states.

### Open-Meteo Forecast API

Purpose: Retrieve current weather and daily forecast using geographic coordinates.

Documentation: https://open-meteo.com/en/docs

Example request:

```text
https://api.open-meteo.com/v1/forecast?latitude=15.2993&longitude=74.124&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto
```

The example coordinates represent Goa. The application must use the selected destination's actual coordinates.

### OpenStreetMap and Overpass API

Purpose: Discover mapped places near a selected destination.

Documentation: https://wiki.openstreetmap.org/wiki/Overpass_API

Testing tool: https://overpass-turbo.eu/

Endpoint:

```text
https://overpass-api.de/api/interpreter
```

Example restaurant query:

```overpass
[out:json][timeout:25];
nwr["amenity"="restaurant"](around:5000,15.2993,74.124);
out center tags;
```

Example hotel query:

```overpass
[out:json][timeout:25];
nwr["tourism"="hotel"](around:5000,15.2993,74.124);
out center tags;
```

Example attraction query:

```overpass
[out:json][timeout:25];
nwr["tourism"="attraction"](around:5000,15.2993,74.124);
out center tags;
```

Category mapping:

| TripMate category | OpenStreetMap tags |
|---|---|
| Restaurant | `amenity=restaurant` |
| Cafe | `amenity=cafe` |
| Hotel | `tourism=hotel` |
| Attraction | `tourism=attraction` |
| Park | `leisure=park` |
| Museum | `tourism=museum` |

Implementation requirements:

- Use POST requests.
- Use selected destination coordinates.
- Keep search radius modest, approximately 3–5 km initially.
- Handle nodes, ways, and relations.
- Normalize results into a shared Place interface.
- Handle missing optional fields.
- Avoid aggressive retries and repeated requests.

### MapLibre and OpenFreeMap

MapLibre React Native: https://maplibre.org/maplibre-react-native/

OpenFreeMap: https://openfreemap.org/

Example map style:

```text
https://tiles.openfreemap.org/styles/liberty
```

Important: MapLibre React Native uses native modules. Contributors must check Expo SDK compatibility and plan for an Expo development build. Do not assume it works in standard Expo Go.

### Optional Future Services

- Wikimedia API: https://www.mediawiki.org/wiki/API:Main_page
- Supabase: https://supabase.com/
- AsyncStorage: https://react-native-async-storage.github.io/async-storage/

Wikimedia and Supabase are not mandatory for the initial five-day sprint.

## 7. Core Data Models

### Destination

```typescript
export interface Destination {
  id: string;
  name: string;
  country?: string;
  region?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
}
```

### Place

```typescript
export type PlaceCategory =
  | "hotel"
  | "restaurant"
  | "cafe"
  | "attraction"
  | "park"
  | "museum";

export interface Place {
  id: string;
  name: string;
  category: PlaceCategory;
  latitude: number;
  longitude: number;
  address?: string;
  website?: string;
  phone?: string;
  openingHours?: string;
  imageUrl?: string;
  source: "openstreetmap";
}
```

### Itinerary Item

```typescript
export interface ItineraryItem {
  id: string;
  title: string;
  date: string;
  startTime?: string;
  endTime?: string;
  notes?: string;
  placeId?: string;
  order: number;
}
```

### Trip

```typescript
export interface Trip {
  id: string;
  name: string;
  destination: Destination;
  startDate: string;
  endDate: string;
  budget?: number;
  currency: string;
  itinerary: ItineraryItem[];
  createdAt: string;
  updatedAt: string;
}
```

### Expense

```typescript
export interface Expense {
  id: string;
  tripId: string;
  title: string;
  category: "travel" | "stay" | "food" | "activity" | "other";
  amount: number;
  date: string;
  note?: string;
}
```

### Packing Item

```typescript
export interface PackingItem {
  id: string;
  tripId: string;
  title: string;
  isPacked: boolean;
}
```

## 8. GitHub Issues and Labels

Contributors should begin by checking the repository's Issues section.

Recommended labels:

| Label | Purpose |
|---|---|
| `good first issue` | Small task for first-time contributors. |
| `beginner` | Limited prior knowledge required. |
| `intermediate` | Requires multiple files or API/state handling. |
| `advanced` | Native integration or complex implementation. |
| `frontend` | UI, components, navigation. |
| `api` | External API integration. |
| `maps` | Map rendering and markers. |
| `storage` | Local persistence. |
| `documentation` | Project and developer documentation. |
| `testing` | Unit, integration, or manual tests. |
| `bug` | Incorrect behaviour. |
| `help wanted` | Maintainers invite contributions. |
| `blocked` | Prerequisite not yet complete. |

### Issue Dependencies

- #10 requires selected coordinates from #9 and the shared Place contract from #11.
- #12 requires #9, #10, and #11.
- #14 requires #13.
- #15 requires destination/place data and confirmed native build compatibility.
- #18 requires #17.
- #19 requires trip and itinerary models.
- #20 requires #17 and #19.

Blocked issues should not be marked Ready to Pick.

## 9. Contribution Workflow

1. Read the complete GitHub issue.
2. Comment that you want to work on it.
3. Wait for maintainer assignment if required.
4. Sync your local `main` branch.
5. Create a feature branch.
6. Implement only the assigned task.
7. Run relevant tests and TypeScript checks.
8. Commit and push your branch.
9. Open a pull request referencing the issue.
10. Respond to review feedback.

Example:

```bash
git checkout main
git pull origin main
git checkout -b feature/issue-9-destination-search

git status
git add .
git commit -m "feat: add destination search"
git push -u origin feature/issue-9-destination-search
```

Use `Closes #9` in the pull request description to link the PR to the issue.

Read [CONTRIBUTING.md](./CONTRIBUTING.md) for complete rules.

## 10. Testing and Quality Requirements

Before submitting a PR:

- [ ] App launches on the agreed target.
- [ ] `npx tsc --noEmit` passes.
- [ ] No obvious runtime errors.
- [ ] Loading, error, empty, and success states are handled.
- [ ] Small-screen layouts are checked.
- [ ] Missing API fields do not crash the UI.
- [ ] No fake results are presented as live data.
- [ ] No secrets or personal information are committed.
- [ ] Documentation is updated when needed.

Suggested testing layers:

| Type | Examples |
|---|---|
| Unit | OSM mapping, date validation, distance calculation, budget totals. |
| Component | Buttons, empty states, filters, packing checkboxes. |
| Integration | Destination search → selection → places/weather. |
| Manual | Installation, navigation, trip creation, restart, persistence. |

## 11. API Policies, Attribution, and Privacy

- Credit OpenStreetMap and its contributors and follow ODbL attribution requirements.
- Follow Open-Meteo's current license and free/non-commercial terms.
- Keep Overpass queries modest and avoid aggressive polling.
- Follow OpenFreeMap style and tile terms.
- Check the license of each Wikimedia image individually.
- Request location permission only when needed.
- Provide manual destination search when permission is denied.
- Never request background location for the MVP.
- Never commit credentials, `.env` files, tokens, or private keys.
- Never fabricate ratings, prices, booking options, phone numbers, or opening hours.

Free public services are not unlimited or guaranteed production infrastructure. Recheck provider terms before public or commercial deployment.

## 12. Limitations

- OpenStreetMap coverage varies by destination.
- Place information may be incomplete.
- Public APIs can be slow, rate-limited, or unavailable.
- Weather forecasts are not guarantees.
- AsyncStorage is local to the device and does not provide cloud synchronization.
- TripMate does not guarantee hotel availability, live prices, ratings, or opening hours.

## 13. Troubleshooting

| Problem | Suggested action |
|---|---|
| Expo command not found | Use `npx expo start`; verify Node.js/npm. |
| Metro cache issue | Run `npx expo start -c`. |
| Dependency mismatch | Use `npx expo install package-name`. |
| TypeScript import error | Check filename casing, exports, and import paths. |
| No geocoding results | Try a more specific destination name. |
| Overpass timeout or 429/5xx | Reduce query scope, wait before retrying. |
| Map not loading in Expo Go | Check native module requirements and development build setup. |
| AsyncStorage data missing | Check storage keys and JSON parsing. |

If blocked for more than 20–30 minutes, post the exact command, error, expected result, and actual result in the issue or team channel.

## 14. Official Learning Resources

- React Native: https://reactnative.dev/docs/getting-started
- Expo: https://docs.expo.dev/
- Expo Router: https://docs.expo.dev/router/introduction/
- TypeScript: https://www.typescriptlang.org/docs/
- Open-Meteo: https://open-meteo.com/
- OpenStreetMap: https://www.openstreetmap.org/
- Overpass Turbo: https://overpass-turbo.eu/
- MapLibre: https://maplibre.org/
- OpenFreeMap: https://openfreemap.org/
- AsyncStorage: https://react-native-async-storage.github.io/async-storage/

## 15. Getting Started

For complete installation instructions, supported development targets, commands, and troubleshooting, read [INSTALLATION.md](./INSTALLATION.md).

For issue claiming, branches, commits, pull requests, and review rules, read [CONTRIBUTING.md](./CONTRIBUTING.md).

---

**Built with ❤️ by the OpenCode community at GeekHaven, IIITA.**

Let's plan better journeys and build together!