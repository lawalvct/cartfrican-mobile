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
cp .env.example .env.local   # point EXPO_PUBLIC_API_URL at your running cartfrican-api
npx expo start               # then press "a" for Android emulator
```

Create a development build early — printing and scanning need native modules that
Expo Go cannot load.

## Architecture documentation

The full implementation contract lives in
[`../integrated-commerce-architecture-docs/`](../integrated-commerce-architecture-docs/README.md)
— especially sections 10 (local SQLite schema), 11 (offline sync protocol) and
17 (mobile architecture). Coding agents must read [`AGENTS.md`](./AGENTS.md) first.
