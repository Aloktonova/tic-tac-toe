# Agent Instructions

## Game-development routing
For any game-development task, load the router skill first and follow the skill it points to. Read the relevant `SKILL.md` before beginning that task. Router reference: https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/router

## Project constraints
- Preserve the existing vanilla HTML, CSS, and JavaScript architecture unless a measured benefit justifies a change.
- Keep the app compatible with Telegram Mini Apps and ordinary mobile/desktop browsers.
- Prefer small, reversible changes over rewrites.
- Preserve existing player data and backward compatibility.
- Never put credentials, tokens, service-account JSON, or private environment values in source control.
- Never trust `initDataUnsafe` as authentication; authenticate with server-validated Telegram `initData`.
- Treat balances, rewards, match outcomes, purchases, admin permissions, and tournament results as server-authoritative.
- Never unlock paid goods from a client callback alone.
- Do not deploy, modify production Firebase rules/data, make purchases, rotate secrets, delete data, or merge to the production branch without explicit user approval.

## Required engineering workflow
1. Inspect the relevant code and current branch before editing.
2. Load the router skill, then read task-specific skills (for example `game-loop`, `game-ui-ux`, `game-feel`, `game-ai`, `web-game-playtest`, and `performance-optimization`).
3. Add or update automated tests for behavior changes.
4. Run the available tests and report exact commands/results. Never claim unrun tests passed.
5. Review the diff for regressions, security, accessibility, and mobile behavior before committing.
6. Keep work on a non-production improvement branch and make focused commits.

## Stack
- Frontend: vanilla HTML, CSS, JavaScript.
- Backend: Node.js serverless API under `backend/api`.
- Data/auth: Firebase Realtime Database and Firebase Authentication.
- Platform: Telegram WebApp SDK.
