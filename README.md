# Cartfrican Mobile

React Native (Expo SDK 57) application for **Cartfrican** — one mobile app, POS first,
with customer shopping and vendor management sharing the same codebase:

| Area | Route group | Purpose |
|---|---|---|
| POS | `(pos)` | Register, sell, held sales, shifts, receipts, inventory, sync |
| Shop | `(shop)` | Customer home, search, product, cart, checkout, orders |
| Vendor | `(vendor)` | Dashboard, products, orders, stock, AI assistant |
| Auth / settings | `(auth)`, `settings` | Login, device activation, preferences |

**Offline-first POS is a first-class feature** (architecture docs section 2.6): an internet
failure must never stop an ordinary sale. Sales are created locally in SQLite with
client-generated UUIDs and synchronized idempotently.

## Stack

| Area | Choice |
|---|---|
| Framework | React Native + Expo SDK 57, TypeScript strict |
| Runtime | Expo **development build** (Expo Go only for limited early UI testing) |
| Routing | Expo Router |
| Local database | `expo-sqlite` behind a repository layer |
| Data / state | TanStack Query · Zustand · React Hook Form · Zod |
| Credentials | Expo SecureStore |
| Hardware | HID barcode scanner first; ESC/POS Bluetooth receipt printing |
| Builds / updates | EAS Build + EAS Update (development / preview / production channels) |
| Testing | Jest + React Native Testing Library + Maestro |

## Getting started

```bash
npm install
cp .env.example .env.local   # set EXPO_PUBLIC_API_BASE_URL to the reachable API URL
npm run api:generate         # regenerate contract types after API/OpenAPI changes
npx expo start               # then press "a" for Android emulator
```

Create a development build early — printing and scanning need native modules that
Expo Go cannot load.

## Phase 1 foundation

The current mobile slice implements short-lived POS device-code activation, stable
installation UUID persistence, SecureStore-only access/refresh tokens, refresh rotation,
staff login, and a same-vendor `pos.sell` permission check before entering the POS shell.
Device activation survives operator logout; credentials do not use AsyncStorage or web
local storage.

Validate changes with `npm run typecheck`, `npm run lint`, `npm test`, and an Expo export
or development build. Hardware validation still requires a physical target device.

## Architecture documentation

The full implementation contract lives in
[`../integrated-commerce-architecture-docs/`](../integrated-commerce-architecture-docs/README.md)
— especially sections 10 (local SQLite schema), 11 (offline sync protocol) and
17 (mobile architecture). Coding agents must read [`AGENTS.md`](./AGENTS.md) first.
