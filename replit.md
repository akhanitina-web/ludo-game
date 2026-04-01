# Ludo Nova Online — Workspace

## Project Overview

**Ludo Nova Online** (formerly Ludo Empire / Royal Ludo Online) is a production-ready mobile Ludo board game built with Expo React Native, targeting Android (Play Store). It features:

- Full Ludo game engine with multiplayer and AI opponents
- Real-time WebSocket multiplayer (matchmaking + private rooms + bot fallback)
- Firebase authentication and leaderboard (with graceful mock fallback)
- Coin economy, daily rewards, spin wheel, store
- Premium visual design: deep navy gradient (`#041a3d → #0b3d91`), glass-morphism cards, subtle glow particles
- **Board fills 90% of screen width**: `boardSize = Math.min(Math.floor(width * 0.90), availH - 4)` — no border wrapper, no white container
- **Board image**: user-uploaded board (`Board_1774414065266.jpeg`) with white background removed → floats on dark navy
- **Uploaded token images**: blue/red/green/yellow token JPEGs from user assets (background-removed PNGs)
- **Step-by-step token movement**: `getTokenPath()` in GameContext computes intermediate positions; 130ms per step
- **Animated token positions**: `LudoBoard` uses `Animated.Value` x/y per token, animates 140ms/cell, bounce on landing, gold glow ring when movable
- **Victory screen**: 40-piece confetti rain, 5 fireworks bursts, crown float + glow, gradient background, slide-in stats card, gold gradient buttons
- **Multiplayer lobby**: PulseRing animation (3 expanding rings) for searching/connecting states; gold gradient room code card; green gradient ready button
- **Render-safe navigation**: all `router.replace()` calls moved from render to `useEffect` in game.tsx
- **WebSocket fix**: API server accepts WebSocket at any path (Replit proxy strips `/api-server` prefix)
- **Real token images**: 3D glossy pawn images (blue/red/green/yellow) with background removed, used in LudoBoard
- **Uploaded board**: Reference board image from user assets used as `ludo_board.png`
- **Renamed to Ludo Nova Online**: app.json, index.tsx, lobby.tsx, settings.tsx, privacy-policy.tsx all updated; package `com.ludonova.game`; scheme `ludonova`
- AdMob ad placeholders (banner, interstitial, rewarded)
- Sound effects via Web Audio API (web) / expo-av (native)

## Monorepo Structure

```text
artifacts/
├── api-server/          # Node.js WebSocket + REST server (Express + ws)
├── royal-ludo/          # Expo React Native app (main game)
└── mockup-sandbox/      # Vite design preview server
```

## Key Files — Expo App (`artifacts/royal-ludo`)

| File | Purpose |
|------|---------|
| `app/_layout.tsx` | Root navigation stack |
| `app/index.tsx` | Main menu screen |
| `app/game.tsx` | Game screen |
| `app/lobby.tsx` | Mode selection + multiplayer setup |
| `app/result.tsx` | Victory/defeat screen |
| `app/daily-reward.tsx` | Daily reward claim |
| `app/spin-wheel.tsx` | Spin-to-win feature |
| `app/leaderboard.tsx` | Leaderboard (Firebase + mock) |
| `app/store.tsx` | Item store (avatars, skins) |
| `app/profile.tsx` | Player profile |
| `app/settings.tsx` | Sound/music toggles, privacy policy |
| `components/LudoBoard.tsx` | Fully procedural board renderer — 15×15 grid drawn with React Native Views; no JPEG |
| `components/DiceRoller.tsx` | Glossy 3D dice with shake/bounce animations |
| `components/PlayerPanel.tsx` | Player info panel with gradient tokens |
| `components/AdBanner.tsx` | AdMob banner placeholder |
| `context/GameContext.tsx` | Full game state, AI logic, multiplayer sync |
| `constants/colors.ts` | Theme: dark navy + vibrant player colors with gradients/glows |
| `constants/gameConstants.ts` | Board layout, token types, path positions |
| `utils/ludoLogic.ts` | Core game logic (movement, capture, win detection) |
| `utils/soundManager.ts` | Web Audio API tones + expo-av bridge |
| `utils/aiPlayer.ts` | AI difficulty logic (easy/medium/hard) |
| `services/multiplayerClient.ts` | WebSocket client (matchmaking, rooms, reconnect) |
| `firebase/firebase.ts` | Firebase SDK init (graceful mock fallback) |
| `assets/images/ludo_board.png` | Legacy JPEG (no longer used — board is now fully procedural) |
| `assets/images/icon.png` | AI-generated app icon |
| `assets/images/tokens.png` | AI-generated token artwork |

## Key Files — API Server (`artifacts/api-server`)

| File | Purpose |
|------|---------|
| `src/index.ts` | Server entry point |
| `src/multiplayer/wsHandler.ts` | WebSocket message handler |
| `src/multiplayer/roomManager.ts` | Room/matchmaking manager + bot support |
| `src/multiplayer/gameLogic.ts` | Server-side game logic + validation |
| `src/multiplayer/types.ts` | Shared types |

## Architecture Notes

### Game Board
- `LudoBoard.tsx` is **fully procedural — no JPEG/PNG** board asset used at runtime
- `StaticBoard` component (memoized): renders 225 React Native Views for the 15×15 cell grid,
  home inner circle areas with 4 slot-circles per color, a center star (clipped rotated squares),
  and a gold border — all via `backgroundColor` / `overflow: 'hidden'` / `transform rotate`
- `CELL = boardSize / GRID` (no border offset since there is no JPEG frame)
- `TOKEN_SIZE = CELL * 0.60` — tokens are centered in their grid cell
- `boardSize = min(floor(width × 0.92), boardAreaH − 8)` so the board is always nearly full-width
- `BOARD_PATH` array maps the 52-step path to `[row, col]` grid coordinates

### Multiplayer
- WebSocket server at `wss://{domain}/api-server/ws`
- Matchmaking: immediate 2-player match; if solo after 12s, fills with AI bots
- Server-side dice rolls and move validation (anti-cheat)
- Reconnection support: `reconnect` message restores session

### AI
- Three difficulty levels: easy (random), medium (strategic), hard (capture-focused)
- AI runs in `GameContext` via `setTimeout` to simulate thinking time

### Firebase
- If `EXPO_PUBLIC_FIREBASE_*` env vars not set, app uses AsyncStorage + mock data
- Auth: Google + Guest login; Firestore: profiles, leaderboard, store purchases

### Build
- Android: `com.royalludo.online`, `versionCode: 1`, `compileSdkVersion: 34`
- EAS config: `eas.json` for APK (development) and AAB (production)

## Known Platform Quirks

- `useNativeDriver: false` everywhere (web compatibility)
- No `textShadow*` or `shadow*` style props — use `boxShadow` (web) or accept deprecation warning on native
- Web safe area insets: top 67px, bottom 34px
- Firebase metro config: `blockList` for `/_tmp_\d+/` in `metro.config.js`
- WebSocket URL: `wss://${domain}/api-server/ws` — same pattern for web and native

## Workflows

| Name | Command |
|------|---------|
| API Server | `pnpm --filter @workspace/api-server run dev` |
| Expo App | `pnpm --filter @workspace/royal-ludo run dev` |
| Component Preview | `pnpm --filter @workspace/mockup-sandbox run dev` |
