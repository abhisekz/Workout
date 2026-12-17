# Jayram 2.o — Workout Tracker

An offline-first gym logger for Jayram Choudhary's (@Jayram2.o) 4-day old-school hypertrophy split.
Live at **https://abhisekz.github.io/Workout/**. Install it to your home screen and it works with no internet.

## Features

- **4-day split** with form cues, exercise variants, supersets and YouTube links
- **Quick logging:** type weight & reps in set 1 and they copy down to the other sets (any set you change keeps its own value)
- **Rest timer:** 45 / 60 / 90 / 120 s presets. Ticking a set starts your last-used preset. When rest ends, a loud siren with vibration and a flashing banner repeats **until you tap STOP**
- **Workout timer:** times the whole session from your first ticked set (or the Start button) until you tap Complete
- **Progress report:** totals, training time, weekly volume chart, per-exercise strength trends and workout history
- **Progressive overload flag** when every set hits the top of the rep range
- **24-week cycle** tracking, which moves on to the next week once all 4 days are done
- **Backup:** export and import your data as a JSON file. Everything is stored on your device

## Files

| File | What it is |
|---|---|
| `index.html` | Page markup |
| `app.js` | All app logic and the workout plan (`WORKOUT_PLAN`) |
| `styles.css` | **Generated** by Tailwind. Don't edit it by hand |
| `src/input.css` | Source styles (fonts, animations) |
| `sw.js` | Service worker (offline support) |
| `manifest.webmanifest`, `icons/` | Install metadata and app icons |
| `fonts/` | Self-hosted Inter and JetBrains Mono (SIL Open Font License) |

## Developing

```bash
npm install          # once
npm run watch        # rebuilds styles.css while you edit
npm run serve        # http://localhost:8080
```

### Before every deploy

1. `npm run build` (regenerates `styles.css`)
2. **Bump `CACHE_VERSION` in `sw.js`** (for example `v2.0.0` → `v2.0.1`). Without this, installed apps won't get the update. With it, they show a "New version ready → Reload" banner.

## Rolling back to v1

The tag `v1.0-stable` is the original single-file version. The branch `rollback-to-v1` contains that version plus a "kill switch" `sw.js` that removes the v2 offline cache from phones that already installed v2. Without it, they'd keep showing v2.

```bash
git switch main
git reset --hard rollback-to-v1
git push --force-with-lease origin main
```

Data is safe in both directions. Both versions use the same storage key, and v1 can read data saved by v2.
