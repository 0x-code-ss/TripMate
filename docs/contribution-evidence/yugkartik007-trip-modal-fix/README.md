# Trip details modal — small-viewport fix evidence (yugkartik007)

Verification of the fix for opencodeiiita/TripMate#90 on the production web
build (`npx expo export --platform web`, served via `npx expo serve`), using
the built-in mock trip **Kyoto & Nara Escape**.

## Files

| File | Viewport | Moment |
| --- | --- | --- |
| `320x568-open.png` | 320 × 568 | Modal just opened — Close (✕) visible at top-right |
| `320x568-after-scroll.png` | 320 × 568 | After scrolling inside the modal body — both action buttons fully visible |
| `360x640-open.png` | 360 × 640 | Modal just opened — Close (✕) visible |
| `360x640-after-scroll.png` | 360 × 640 | After scrolling inside the modal body — both action buttons fully visible |

## Observed DOM measurements (Chromium, production build)

### 320 × 568

- Close button: `x 250, y 43.5, 35×35` — fully visible on open (was `y −76.17` before the fix).
- Before inner scroll: `Explore places →` top at `y 570.5`, `Saved places` top at `y 617.5` (below the fold).
- After inner scroll: `Explore places →` at `y 429.5`, `Saved places` at `y 476.5` — both fully visible with bottom padding inside the modal.

### 360 × 640

- Close button: `x 290, y 47, 35×35` — fully visible on open.
- Before inner scroll: `Explore places →` visible (`y 542.5`), `Saved places` clipped (`y 589.5`).
- After inner scroll: `Explore places →` at `y 498`, `Saved places` at `y 545` — both fully visible.

No horizontal overflow, no rounded-corner or hero-image glitches observed at
either viewport.
