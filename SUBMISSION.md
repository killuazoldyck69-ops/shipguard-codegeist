# Codegeist 2026 — Devpost submission pack (paste-ready)

Deadline: Dec 22, 2026 12:00 PM PT = **Dec 23, 2026 2:00 AM Bangladesh**. Submit before that.

**Project name:** ShipGuard for Jira
**Tagline:** Context first. Ship second. A Forge panel that scores if a Jira issue is truly ready to ship.
**Category:** Apps for Software Teams
**Repo:** https://github.com/killuazoldyck69-ops/shipguard-codegeist
**Demo video:** upload demo/shipguard-demo.mp4 to YouTube (public, <5 min), paste link here: __________
**Forge installation link: enable Sharing at https://developer.atlassian.com/console/myapps/626d02fa-e67d-47a5-b430-f2c67b02a095/manage/distribution then paste generated link. App ID: 626d02fa-e67d-47a5-b430-f2c67b02a095

## Inspiration
Issues look ready until release day, when the missing owner, acceptance criteria, linked PR and due date turn into a late-night hunt. We wanted that risk visible inside the issue itself.

## What it does
ShipGuard adds a native Forge issue panel to Jira. It reads the issue through the Jira REST API and scores 9 weighted context checks from 0–100: description, owner, priority, labels/components, linked work, discussion, subtasks, due date, status movement. It shows a verdict and the single highest-impact next action, and one click posts the missing-context checklist as a Jira comment.

## How we built it
Atlassian Forge with UI Kit (native rendering), a resolver function calling the Jira REST API with minimum scopes (read/write:jira-work), and a pure scoring engine in src/lib.js covered by unit tests (npm test).

## Challenges
Weighting checks by real release risk instead of vanity completeness, and keeping scopes minimal while still letting teams act (checklist comment) without leaving Jira.

## Accomplishments
A five-second answer to "can we ship this?" inside the issue, with an actionable checklist instead of another dashboard.

## What we learned
Context is a product feature: the cheapest release-risk tool is the one that lives where work already happens.

## What's next
Teamwork Graph signals (linked Confluence/Bitbucket activity), sprint-level readiness rollups, and a Rovo agent that can answer "what is blocking this release?"

## Built with
Atlassian Forge, UI Kit, Jira REST API, JavaScript, Node.js

## Judge testing instructions
1. Open the Forge installation link: enable Sharing at https://developer.atlassian.com/console/myapps/626d02fa-e67d-47a5-b430-f2c67b02a095/manage/distribution then paste generated link. App ID: 626d02fa-e67d-47a5-b430-f2c67b02a095
2. Open any issue — find the ShipGuard panel on the right.
3. Try a bare issue (low score, High risk) and a complete issue (high score).
4. Click "Post checklist as comment" and see the checklist appear in the issue comments.
