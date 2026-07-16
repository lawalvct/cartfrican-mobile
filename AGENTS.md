# Cartfrican Mobile — Instructions for Coding Agents

> Expo has changed significantly across SDK versions. Read the exact versioned docs at
> https://docs.expo.dev/versions/v57.0.0/ before writing any code.

This repository is the **Expo mobile application** of the Cartfrican platform.
POS is the first priority, but the app also serves customer shopping and vendor
management — never assume every user is a cashier. The Laravel repo
(`cartfrican-api`) owns the API contract.

## Before writing or modifying code

1. Read `../integrated-commerce-architecture-docs/README.md` (reading order).
2. Read sections 10 (local SQLite schema), 11 (offline sync protocol), 17 (mobile
   architecture) and 25 (coding rules).
3. Inspect the existing local-db repositories and sync services before adding new ones.

## Non-negotiable rules (docs sections 2.6, 10, 11, 25)

- Offline-first: an internet failure or AI outage must never stop an ordinary POS sale.
- Create the entity UUID **before** the local save. Never generate a new UUID when
  retrying a record, and never let the server replace a mobile-generated UUID.
- Every offline operation gets a monotonically increasing `local_sequence` per device.
- Never delete a pending sync operation before the server acknowledgement is stored.
- Sync batches are idempotent; retrying a batch must not duplicate sales. Failed
  operations stay visible to the operator — do not hide sync failures.
- Persist the sale before printing; print from the persisted sale. A printing failure
  must never duplicate a sale.
- Never clear local sales at logout without a recovery check for unsynchronized data.
- Tokens live in SecureStore only. No complete KYC/bank documents stored locally.
- Support HID (keyboard-mode) barcode scanners first; camera scanning is optional later.
- Printer libraries require physical testing on target hardware before adoption.
- Do not rely on background tasks as the only sync mechanism — sync at startup, login,
  connectivity return, after online sales, manual retry and shift close.
- Use TanStack Query for server state, Zustand for local UI/cart state, Zod for validation.
- API types come from the generated client (Laravel OpenAPI) — never hand-written.
