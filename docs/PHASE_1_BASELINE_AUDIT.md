# Phase 1 — Repository baseline audit

Date: 2026-12-29
Repository: https://github.com/Aloktonova/tic-tac-toe
Baseline branch: `main`
Baseline commit: `1043307fada42477e4ad268779756713a5032c79`
Improvement branch: `codex/premium-telegram-platform`
Branch created from the baseline commit. No production branch or live deployment was modified.

## Scope and evidence

Inspected the recursive Git tree at the baseline commit, root application files, backend API, Firebase rules, README, latest commit metadata/diff, and selected game, matchmaking, authentication, rewards, and payment paths.

A local working-tree checkout, browser automation, Firebase emulator, production Firebase access, Telegram credentials, and Vercel environment are not available in this session. Therefore local git status, local test execution, real-device Telegram testing, production data compatibility, and deployed rule parity remain unverified. No tests are claimed as passed.

## Feature inventory (repository evidence)

| Area | Evidence found | Audit status |
|---|---|---|
| Web UI | Vanilla HTML/CSS/JS, multiple screen containers and bottom navigation | Present; full interaction QA pending |
| Game engine | 3x3 board, win/draw detection, move validation | Present |
| AI | Random Easy, mixed random/minimax Medium, Adaptive probability, alpha-beta minimax for stronger modes | Present; exhaustive tests pending |
| Animation/audio | `animations.js`, `animations.css`, procedural sound and particle code | Present; mobile/performance QA pending |
| Firebase | Realtime Database client, custom-token endpoint, `rules.json` | Present; deployed rules and emulator validation pending |
| Friend multiplayer | Firebase rooms, room links/sharing, online move code | Present; security and race-condition testing pending |
| Battle matchmaking | Queue entries, transactions, room creation, bot fallback | Present; fallback is simulated AI, not a real player |
| Profile/progression | XP, wins/losses/draws, streaks, profile and match history rendering | Present; integrity risks below |
| Daily rewards | Frontend daily reward flow and backend reward-related routes | Present; idempotency/auth review required |
| Referrals | Referral deep-link construction and referral reward constants | Present; full abuse-resistance review pending |
| Store | Wallpaper catalog/assets, owned-item state, coin purchase code | Present; fulfillment authorization review pending |
| Telegram Stars | Invoice creation and webhook pre-check/successful-payment handling | Present; idempotency/authorization risks below |
| Tournaments | Weekly tournament UI, joins and standings data | Present; authoritative match progression not established |
| Leaderboard | UI and Firebase leaderboard paths/rules | Present; source-of-truth review pending |
| Admin/notifications | Admin endpoints, templates, notification history/broadcast routes | Present; one public read path has a write side effect |
| i18n | Language setting and RTL-related CSS; README says multi-language support | Partial; translation completeness unverified |
| Backend deployment | `backend/api/index.js`, Vercel config and Node dependencies | Present; README's `backend/server.js` instructions are stale/mismatched |
| Tests/CI | No test files or workflow files found in the recursive tracked-file tree | Missing at this baseline |

## Verified findings and priorities

### Critical — fix before production expansion

1. **Channel-reward identity is not bound to verified Telegram initData.** `POST /api/check-channel` accepts `userId` and `telegramId` from the request body, checks channel membership for the supplied Telegram ID, and credits the supplied Firebase user ID. It does not validate signed Telegram initData or prove those two IDs belong to the same person. This permits identity substitution and cross-account reward mutation.
2. **Match results are not protected as server-authoritative.** Firebase `users/$userId/matchHistory` allows the authenticated user to write their own match history. This lets a client fabricate its personal match history and undermines trusted statistics if downstream rankings/rewards consume it.
3. **Room writes are broad at the room root.** The rules permit an authenticated room participant to write the room record. Client-side move checks do not establish server authority; a modified client can attempt illegal board/turn/result updates. A trusted transaction/Callable/HTTP server move endpoint and compatible rules are required before competitive rewards or ranking rely on room outcomes.

### High — remediate before monetization/competitive launch

4. **Invoice creation does not authenticate the requesting Telegram user.** `POST /api/create-invoice` accepts a client-supplied `userId` and product ID without validating Telegram initData. The success webhook does compare payer ID to payload user ID and verifies product/currency/amount, which is a useful control, but invoice creation still needs verified identity binding and durable order records.
5. **Payment idempotency has a read-then-write race.** The webhook checks for a charge record, grants the item, then writes the payment record. Concurrent duplicate deliveries can both pass the initial check. Fulfillment and charge claiming need an atomic claim/transaction or equivalent durable idempotency mechanism.
6. **Public notification-template GET has a database write side effect.** `GET /api/notification-templates` calls `ensureDefaultTemplates` before returning data. A public read should not initialize/mutate database state; make initialization an authenticated admin action or a controlled migration.
7. **Daily channel reward claim is a non-atomic read/mark/credit sequence.** Concurrent calls can race between checking `claimed` and writing it. It also currently trusts caller-supplied identity. Use a verified identity and atomic idempotency key/transaction.
8. **Firebase server-write compatibility is unresolved.** Several backend paths mutate Realtime Database through unauthenticated REST `fetch` calls even though the server initializes Firebase Admin SDK. The checked-in rules deny direct writes to sensitive fields such as `coins`, `ownedItems`, and `unlockedWallpapers`; whether privileged production rules or query auth are configured is unknown. Verify deployed rules and migrate trusted writes to Firebase Admin SDK before assuming reward/payment fulfillment succeeds.
9. **Tournament/player-authored data requires authority review.** Some player enrollment fields are self-writable while tournament aggregate results are protected. Validate that all scoring and completion paths are server-generated, not client-derived.

### Medium / maintenance

10. The README is stale: it says leaderboard, match history and animations are future work even though code paths exist; it instructs running `backend/server.js`, which is absent from the tracked tree.
11. Large single-file application modules (`script.js` ~190 KB, `style.css` ~74 KB, `backend/api/index.js` ~70 KB) raise maintainability and regression risk. Refactor incrementally with regression coverage, not a wholesale rewrite.
12. Browser-only and Telegram WebApp flows need separate test coverage; the repository includes a Firebase public client configuration (Firebase web API keys are identifiers, not server credentials). Verify Firebase rules and authorized domains in Firebase console; do not treat this client config as a private secret.
13. AI modes currently expose Easy/Medium/Hard/Adaptive in UI. The minimax routine appears to provide optimal play for its side, but exhaustive state-space verification and the requested explicit Unbeatable label/mode are still outstanding.

## Protection and next actions

- Improvement branch created from `main`; baseline commit preserved.
- Added `AGENTS.md` with the required router-first game-development workflow and production safety constraints.
- No Firebase rules, production records, secrets, payments, production branch, or live deployment were changed.
- The requested `npx skills add ...` command was not executed: this session has no local project shell/checkout, and the router's own guidance says not to install vendor skills on a user's behalf. The router and task-relevant skill instructions were read from the public skill repository for this work instead.
- Phase 1 is not fully closed until a local checkout/browser test environment is available and the deployed Firebase rules/backend configuration are compared with the repository.
- Phase 2 should start with remediation of findings 1–8, beginning with authenticated identity binding and server-authoritative match state. Do not change production rules until emulator tests and compatibility review pass.


## Phase 2 progress (work on improvement branch)

Implemented in commits after the baseline:
- Added `AGENTS.md` with router-first game-development workflow, project constraints, and production safeguards.
- Added this audit document.
- `POST /api/check-channel` now validates signed Telegram initData and binds the claimed Firebase UID and optional body Telegram ID to the verified Telegram account.
- Channel achievement claim now uses Firebase ETag compare-and-set to prevent concurrent duplicate claims.
- `POST /api/create-invoice` now validates signed Telegram initData and derives the invoice payload identity from the verified user rather than trusting the request body.
- Public `GET /api/notification-templates` is now a read-only database read; default initialization remains a separate admin operation.
- Frontend Stars callbacks no longer write paid entitlements directly. They wait for webhook-written Firebase entitlement state before unlocking an item.

Static verification performed after edits:
- Checked that the new identity-validation and template-read code exists in the improvement branch.
- Checked that the frontend no longer writes `ownedItems/{itemId}` on a Stars callback.
- Checked that the Stars callback is declared async where it awaits entitlement confirmation.
- These are source-level checks only. JavaScript syntax checks, automated tests, Firebase emulator tests, Telegram webhook replay tests, and live payment tests have not been run.

Remaining Phase 2 blockers:
- Make Stars webhook charge claiming and fulfillment atomic/idempotent under concurrent retries.
- Move sensitive Firebase server writes to Admin SDK and validate deployed rule compatibility.
- Make daily login, generic achievement, coin purchases, XP/statistics, match history, and tournament scoring server-authoritative and idempotent.
- Remove client-side admin identity as an authorization source (server authorization remains the authority; UI visibility is cosmetic).
- Add executable unit/integration tests and run them in a local checkout or CI.
- Confirm all changes against the actual deployed Firebase rules without applying any production changes.
