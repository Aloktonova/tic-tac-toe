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

Initial audit found 18 advisories (2 critical, 4 high, 12 moderate). The reviewed remediation now pins Firebase Admin to `^13.10.0`, overrides the vulnerable `qs` and `uuid` transitive versions, and refreshes the lockfile. A Node 24 CI run completed all 8 tests and reported **0 dependency advisories** (`info: 0, low: 0, moderate: 0, high: 0, critical: 0`). Firebase Admin 14.7.0 was trialed but caused Vercel function invocation failures, so the preview-compatible 13.10 line was retained. Do not use `npm audit fix --force` blindly.


## Preview verification (2026-12-29)

- Vercel preview build for the improvement branch completed with state `READY`.
- `GET /api/health` returned HTTP 200.
- `GET /api/webhook` returned HTTP 503 with `Payment webhook is not configured`. This is intentional fail-closed behavior because `WEBHOOK_SECRET` is absent from the connected Vercel environment-variable list.
- No Telegram charges, live purchases, production secret changes, or production deployments were performed.
