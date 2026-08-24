# BeatBox

BeatBox is an Android-first music platform for discovering, streaming, and sharing audio.

## Current build

- Expo Router + React Native mobile application
- Dark, premium music experience with Home, Discover, Library, and Profile tabs
- Free music upload flow with audio file selection and metadata
- Search, likes, playlists/library entry points, mini-player, and full player interaction
- Premium screen with the five free premium-use model clearly separated from uploads
- BeatBox visual assets and app icon

## Product rules

Music uploads are always free and never consume premium uses. The backend must remain authoritative for premium usage and subscription state before enabling premium creator features.

## Run locally

```bash
pnpm install
pnpm exec expo start
```

The secure auth, API persistence, object storage, and Stripe webhook work belongs behind the mobile client and should be configured through Replit-managed connections before production.