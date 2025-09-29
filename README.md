# MSAL Graph Mail Microservice — Modular

A modular Node.js microservice built to integrate with automation agents.  
Supports:
- Client Credentials (Application) flow for headless agents (`/token/app`) — recommended for automation.
- Delegated Authorization Code flow (Confidential client) — `/auth/login` → `/auth/callback`.
- PKCE demo for public clients (`/auth/pkce`) — optional, controlled via `ENABLE_PKCE`.
- Mail operations (list unread, extract OTPs, mark read, delete, send) in both application and delegated modes.

## Project structure (modular)
- src/
  - app.js
  - config/
  - logger.js
  - routes/
  - controllers/
  - services/
  - utils/
- postman/

## Quick start
1. Copy `.env.example` -> `.env` and fill values.
2. `npm install`
3. `npm start`
4. Use Postman collection in `postman/` to test locally.

## For agents
- Use `GET /token/app` to obtain an app token (client credentials).
- Use app token with `Authorization: Bearer {{app_access_token}}` to call endpoints under `/app/messages`.

## PKCE
- For microservice agents you do NOT need PKCE. PKCE included for public client integration only.

Security: don't commit `.env`. Use certificates in production.

