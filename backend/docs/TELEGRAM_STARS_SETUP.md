# Telegram Stars payment configuration

The backend endpoint is `POST /api/webhook`. It verifies Telegram's `X-Telegram-Bot-Api-Secret-Token` header against `WEBHOOK_SECRET` before processing updates. It uses Firebase Admin SDK for all purchase fulfillment and keeps payment records under `/payments/{telegram_payment_charge_id}`.

## Required Vercel environment

For the production environment, verify that these existing entries contain the correct, non-empty values:
- `BOT_TOKEN` — Telegram bot token.
- `FIREBASE_DATABASE_URL` — Realtime Database URL.
- `FIREBASE_SERVICE_ACCOUNT_JSON` — service-account JSON for the Firebase project that owns that database.

**Required but currently absent from the connected Vercel project's variable-name list:**
- `WEBHOOK_SECRET` — a random Telegram webhook secret. Add it to Vercel Production before configuring the webhook. Do not commit it or paste it into chat.

Generate a value locally (the output is a secret):
```bash
openssl rand -hex 32
```

In Vercel → Project → Settings → Environment Variables, add `WEBHOOK_SECRET` for Production. Add a separate value for Preview only if you use a separate Telegram test bot. Never use the production bot's webhook to target a preview deployment.

The code deliberately returns HTTP 503 when this variable or Firebase Admin initialization is missing. It does not silently disable webhook authentication.

## Configure Telegram after an approved production release

Set shell variables locally without printing them:
```bash
export BOT_TOKEN='(read from your password manager)'
export WEBHOOK_SECRET='(same value saved in Vercel Production)'
``

After the production deployment is confirmed ready, register the stable production URL:
```bash
curl --fail-with-body -sS -X POST \
  "https://api.telegram.org/bot${BOT_TOKEN}/setWebhook" \
  --data-urlencode 'url=https://tic-tac-toe-aloktonovas-projects.vercel.app/api/webhook' \
  --data-urlencode "secret_token=${WEBHOOK_SECRET}" \
  --data-urlencode 'allowed_updates=["message","pre_checkout_query"]'
``

Verify the registration without exposing the token:
```bash
curl --fail-with-body -sS "https://api.telegram.org/bot${BOT_TOKEN}/getWebhookInfo"
``
The returned URL should end in `/api/webhook`; inspect `last_error_message` and `pending_update_count` if delivery is unhealthy.

## Payment behavior

- Invoice creation validates signed Telegram Mini App initData and chooses the payer identity and product price on the server.
- Pre-checkout validates payload, payer ID, Stars currency (`XTR`), and exact server-side price, then checks Telegram's answer API response.
- Successful payment validates the Telegram payer and charge ID.
- Firebase Admin transactions claim a charge with a short processing lease, atomically add a per-user charge marker with the entitlement, and finally mark the payment fulfilled.
- Duplicate deliveries do not grant a second item or extend an XP boost twice. If a worker fails after claiming, Telegram retries can recover after the lease expires.
- The frontend only activates an entitlement after the webhook has written it to Firebase.

## Safe verification

The automated tests use a fake in-memory Realtime Database and do not contact Telegram, Firebase production, or make purchases. Do not test with a real Stars payment. Use a separate test bot and test environment if end-to-end Telegram webhook verification is needed.

## Current blockers

- `WEBHOOK_SECRET` is not present in the connected Vercel project's environment-variable metadata. A user with Vercel access must add it; this agent has not created or rotated a production secret.
- The Vercel production deployment is not being changed here. The improvement branch preview is for validation only.
- Confirm the service-account JSON value is valid in Vercel without copying it into chat or logs.


## Dependency audit snapshot

The Node 26 CI run on 2026-12-29 reported 18 backend dependency advisories: 2 critical, 4 high, and 12 moderate. The critical transitive packages reported were `proxy-addr` and `websocket-driver`; high advisories also included `@fastify/busboy`, `@grpc/grpc-js`, `body-parser`, and `node-forge`. The audit identified `firebase-admin` 14.7.0 as the available major-version remediation for several Firebase dependency advisories, while the current manifest still uses 12.7.0.

These vulnerabilities are not resolved by the payment patch. Upgrade the backend dependency tree in a separate reviewed change, run the full backend tests and Vercel preview build, and confirm API compatibility before promoting. Do not use `npm audit fix --force` blindly.
