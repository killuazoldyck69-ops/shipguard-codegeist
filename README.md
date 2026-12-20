# ShipGuard for Jira — Codegeist 2026

**Context first. Ship second.**

ShipGuard is an Atlassian Forge app (Jira issue panel, UI Kit native rendering) that scores whether a Jira issue has enough context to ship with confidence.

## What it does
- Reads the open issue via the Jira REST API from a Forge resolver (`read:jira-work`).
- Scores 9 weighted context checks (0–100): description quality, owner, priority, labels/components, linked work, discussion, subtask breakdown, due date, status movement.
- Shows a verdict (Ship with confidence / Almost ready / Needs context / High risk) and the single highest-impact next action.
- One click posts the missing-context checklist as a Jira comment (`write:jira-work`) so the whole team sees the gaps.

## Why
Teams discover missing context during release, not planning. ShipGuard surfaces it inside the issue, where the work already lives — no new dashboard, no extra tool.

## Run / test the scoring logic
```bash
npm test   # 3 unit tests for the pure scoring engine in src/lib.js
```

## Deploy on Forge
```bash
npm install -g @forge/cli
forge login
forge create   # or: forge register  (writes your app id into manifest.yml)
npm install
forge deploy
forge install --site <your-site>.atlassian.net --product jira
```
Then open any Jira issue — the **ShipGuard** panel appears on the right.

> Note: `manifest.yml` ships with a placeholder app id. `forge register`/`forge create` replaces it with your own before deploy. Judges: use the installation link in the Devpost submission, or deploy from this repo with the steps above.

## Structure
- `manifest.yml` — Forge modules, scopes, runtime
- `src/frontend/index.jsx` — UI Kit issue panel
- `src/resolvers/index.js` — Jira REST reads + checklist comment
- `src/lib.js` — pure, unit-tested scoring engine
- `demo/` — demo video, thumbnail, slides, script

Category: Apps for Software Teams. Built during Codegeist 2026 (Dec 2026).
