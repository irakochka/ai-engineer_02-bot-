# Project guidance

This project is the `08-hono-telegram-bot` lesson, copied into its own repository folder. Keep its existing three-layer structure under `src/` and preserve the Hono webhook implementation.

## Structure and responsibilities

- `src/server.mjs` is the entry point. It starts the Node.js server and attempts to register the Telegram webhook.
- `src/presentation/` contains Hono routes and HTTP handling. Keep request parsing, HTTP status codes, webhook secret checks, and routing here.
- `src/application/` contains use cases for bot commands and must not depend on Hono or HTTP request objects.
- `src/adapter/` contains integrations with Telegram and external APIs (weather, jokes, currency).
- Keep dependencies flowing from presentation to application and adapters; application may use adapters. Adapters must not import presentation or application modules.
- `docs/` contains the lesson diagrams and supporting materials.

## Secrets and local setup

- Never commit bot tokens, webhook secrets, `.env` files, or `token.mjs`.
- `src/adapter/telegram-api-client.mjs` currently imports `../../token.mjs`. Create that local file with exports named `TELEGRAM_TOKEN` and `TELEGRAM_WEBHOOK_SECRET`; it is intentionally ignored by Git.
- `.env.example` documents the values without containing real credentials. If secret handling changes, update the code and this guide together.
- Install dependencies with `npm install`; start the public tunnel with `npm run tunnel` and the bot with `npm start` in separate terminals.

## Changes and verification

- Keep the existing dependency set in `package.json`; avoid introducing libraries for functionality available in Node.js or Hono already present.
- After changing a `.mjs` file, run `node --check` on it. For changes affecting dependencies or webhook wiring, verify imports and startup configuration without exposing credentials.
