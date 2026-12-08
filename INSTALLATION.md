# TripMate — Installation and Development Setup

This guide explains how to set up TripMate locally and run the Expo development server.

Follow the steps in order. You do not need to build any feature before completing this setup.

## 1. Prerequisites

Install these tools first.

| Tool | Requirement | Download |
|---|---|---|
| Node.js | Current LTS version | https://nodejs.org/ |
| npm | Installed with Node.js | Included with Node.js |
| Git | Current version | https://git-scm.com/ |
| VS Code | Recommended editor | https://code.visualstudio.com/ |
| Expo Go | For compatible mobile development | https://expo.dev/go |

You can run the application using a supported web target, Android emulator, or compatible physical device.

### Verify installations

Open PowerShell, Command Prompt, or the VS Code terminal.

Run:

```powershell
node -v
npm -v
git --version
```

Each command should display a version.

If any command is not recognized, install the missing software and reopen the terminal.

## 2. Get Access to the Repository

Make sure you have access to the TripMate GitHub repository.

Repository:

https://github.com/opencodeiiita/TripMate

If the repository is private, you must be added as a collaborator or granted access through the organization before cloning.

## 3. Clone the Repository

Open a terminal in the directory where you want the project.

Run:

```bash
git clone https://github.com/opencodeiiita/TripMate.git
```

Move into the project directory:

```bash
cd TripMate
```

Open the project in VS Code:

```bash
code .
```

If the `code` command does not work, open VS Code manually and choose:

**File → Open Folder → Select TripMate**

## 4. Understand the Project Structure

The initial repository uses Expo Router.

The current app routes are under:

```text
src/app/
```

The target architecture will organize additional code into:

```text
TripMate/
├── src/
│   └── app/           # Application screens and routes
├── assets/            # Images, fonts and static assets
├── components/        # Reusable UI components
├── features/          # Feature-specific logic
├── services/          # API and storage services
├── types/             # TypeScript types
├── constants/         # Shared configuration
├── hooks/             # Reusable hooks
├── store/             # Application state
├── utils/             # Helper functions
├── docs/              # Additional documentation
├── package.json
├── app.json
└── tsconfig.json
```

Do not create a second Expo application inside this folder.

Do not move existing routes or create competing navigation folders without checking with the maintainers.

## 5. Install Dependencies

From inside the TripMate directory, run:

```bash
npm install
```

This installs dependencies listed in `package.json`.

Wait until the installation completes.

If installation fails:

1. Check your internet connection.
2. Check your Node.js and npm versions.
3. Read the complete error message.
4. Retry after correcting the underlying issue.

Do not delete the lockfile or blindly upgrade dependencies to resolve an unrelated error.

## 6. Start the Development Server

Run:

```bash
npx expo start
```

The Expo development server will start and display a QR code and available commands.

### Option A — Run on the Web

If web dependencies are configured, press:

```text
w
```

Or run directly:

```bash
npx expo start --web
```

The browser preview normally opens at:

```text
http://localhost:8081
```

### Option B — Run on Android

1. Install Expo Go on your Android device.
2. Connect your phone and development computer to the same network.
3. Start Expo using `npx expo start`.
4. Scan the QR code using Expo Go.
5. Wait for the application to load.

If your network blocks local connections, try the Expo tunnel option:

```bash
npx expo start --tunnel
```

### Option C — Run on an Android Emulator

1. Install Android Studio.
2. Install the Android SDK and create an Android Virtual Device.
3. Start the emulator.
4. Run:

```bash
npx expo start
```

5. Press `a` to open the app on the Android emulator.

### Option D — Run on iOS

Native iOS builds require macOS and Xcode.

For compatible features, iOS users can test through Expo Go on a physical device.

For native development, use an appropriate Expo development build.

## 7. Useful Development Commands

| Command | Purpose |
|---|---|
| `npm install` | Install project dependencies. |
| `npx expo start` | Start Expo development server. |
| `npx expo start --web` | Start web preview. |
| `npx expo start -c` | Clear Metro cache and restart. |
| `npx tsc --noEmit` | Check TypeScript errors. |
| `npm ls` | Inspect dependency tree. |
| `npx expo install package-name` | Install an Expo-compatible dependency. |

Use `npx expo install` for Expo-compatible native packages whenever possible.

Do not upgrade all dependencies while implementing an unrelated feature.

## 8. Understanding the APIs

The first five-day development plan uses public data services.

You do not need to create accounts or configure mandatory API keys for the initial Open-Meteo and Overpass integrations under the documented usage terms.

### 8.1 Destination Search — Open-Meteo

Documentation:

https://open-meteo.com/en/docs/geocoding-api

Example URL:

```text
https://geocoding-api.open-meteo.com/v1/search?name=Goa&count=5&language=en&format=json
```

To test:

1. Open the URL in your browser.
2. Inspect the JSON response.
3. Find the destination result.
4. Check its latitude and longitude.
5. Compare the values with the selected destination in the application.

### 8.2 Weather — Open-Meteo Forecast

Documentation:

https://open-meteo.com/en/docs

Example URL:

```text
https://api.open-meteo.com/v1/forecast?latitude=15.2993&longitude=74.124&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto
```

These are example Goa coordinates. The application must use the coordinates selected through geocoding.

### 8.3 Nearby Places — Overpass API

Documentation:

https://wiki.openstreetmap.org/wiki/Overpass_API

Testing tool:

https://overpass-turbo.eu/

Example restaurant query:

```overpass
[out:json][timeout:25];
nwr["amenity"="restaurant"](around:5000,15.2993,74.124);
out center tags;
```

To test:

1. Open Overpass Turbo.
2. Paste the query into the editor.
3. Select Run.
4. Inspect the results on the map and in the data view.
5. Experiment with other OSM tags.

### 8.4 Maps — MapLibre and OpenFreeMap

Documentation:

- https://maplibre.org/maplibre-react-native/
- https://openfreemap.org/

Example style:

```text
https://tiles.openfreemap.org/styles/liberty
```

MapLibre React Native requires native modules. Contributors working on the map issue must check the current Expo SDK compatibility and use a development build when required. Standard Expo Go support must not be assumed.

## 9. Adding Dependencies

Before installing a package:

1. Check whether it is already installed.
2. Check whether the feature actually requires it.
3. Read its official documentation.
4. Check compatibility with the project's Expo SDK.
5. Ask the maintainer before introducing major new architecture or paid dependencies.

For Expo-compatible packages:

```bash
npx expo install package-name
```

Example:

```bash
npx expo install @react-native-async-storage/async-storage
```

Do not commit `node_modules/` to Git.

## 10. Running TypeScript Checks

Run:

```bash
npx tsc --noEmit
```

If errors appear:

1. Read the file path and line number.
2. Check imports and exports.
3. Check TypeScript types.
4. Fix the issue.
5. Run the command again.

Do not submit a PR claiming that TypeScript checks pass if they have not been run.

## 11. Git Setup

Check the repository's remote:

```bash
git remote -v
```

Check your Git identity:

```bash
git config user.name
git config user.email
```

If you need to configure your commit identity:

```bash
git config --global user.name "Your Name"
git config --global user.email "your-github-email@example.com"
```

Use an email associated with your GitHub account or your GitHub-provided noreply email.

Your Git commit identity and GitHub authentication are separate settings.

## 12. Common Troubleshooting

### Expo command not found

Use:

```bash
npx expo start
```

Verify Node.js and npm installation.

### Metro bundler or cache issue

Stop the server using `Ctrl + C`.

Then run:

```bash
npx expo start -c
```

### Dependency version mismatch

Use:

```bash
npx expo install package-name
```

Check the Expo SDK compatibility of the dependency.

### TypeScript import error

Check:

- Exact filename casing.
- Exported component/function name.
- Relative import path.
- Missing dependencies.

Then run:

```bash
npx tsc --noEmit
```

### API returns no destination results

Try a more specific spelling and inspect the raw JSON response.

An empty result does not necessarily indicate an application bug.

### Overpass timeout or rate limit

- Reduce the query radius.
- Avoid repeated requests.
- Wait before retrying.
- Show an error state rather than retrying continuously.

### Map does not work in Expo Go

Check the native module requirements for MapLibre and use an Expo development build if necessary.

### AsyncStorage data disappears

Check:

- Whether the data was actually saved.
- Whether the correct storage key is being used.
- Whether JSON parsing succeeds.
- Whether data is loaded during application initialization.

## 13. Before Starting Your Assigned Issue

Make sure:

- [ ] You can clone the repository.
- [ ] Dependencies install successfully.
- [ ] The Expo server starts.
- [ ] You can open the application on a supported target.
- [ ] You understand the assigned GitHub issue.
- [ ] You have read its dependencies and acceptance criteria.

Do not start an issue labelled `blocked`.

## 14. Need Help?

If you are blocked for more than 20–30 minutes, share:

1. The command you ran.
2. The complete error message.
3. What you expected to happen.
4. What actually happened.
5. Your environment (Windows, macOS, Linux, Android, or iOS).

Ask questions in the relevant GitHub issue or the designated team channel so other contributors can benefit from the answer.

---

**Next:** Read [CONTRIBUTING.md](./CONTRIBUTING.md) to learn how to claim issues, create branches, commit changes, and submit pull requests.

**Happy building! ✈️**