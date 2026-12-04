# Psychosynthesis Practice PWA — Design Thinking

## 1. Root problem

A beginner practicing psychosynthesis alone has access to the techniques but lacks three things:
**structure** (what to do when), **sequence discipline** (Assagioli's order: observation →
disidentification → centers/will → subpersonality work), and a **safety net** (no teacher to
notice when heavy material surfaces).

Success = a beginner practices correctly, consistently, and safely — with zero noise.
The sequence and the pause button are the product.

## 2. Final solution

A small, offline-first PWA: one guided daily session (10–15 min) that unlocks progressively by
completion, an evening review reduced to three questions, and a private journal that never
leaves the device.

- **Daily session:** Settle → Self-observation → Focus of the day (current module exercise) → Return.
- **Progression:** modules unlock only when the previous one is finished — never by calendar.
- **Safety:** global "Pause & Ground" on every exercise screen; check-in gates before
  centers-of-consciousness and subpersonality modules; plain referral language when the
  check-in signals distress.
- **Will training streaks measure kept promises, not app opens.**
- **No** accounts, analytics, community features, badges, or AI journal interpretation.

## 3. Implementation plan

### a) Goal and success measures
1. A first-time user completes a full daily session without external help.
2. The user cannot reach module content out of order (verified by navigation tests).
3. The app works fully offline and after reinstall (service worker + IndexedDB persistence).

### b) Minimum scope (MVP)
In: session player with per-step timers, 5 curriculum modules (observation, disidentification,
centers, will, subpersonality dialogue), evening review, journal with export, check-ins,
pause/ground, install + offline.
Out: voice audio, smartwatch, paper export, community, notifications-as-hooks, themes.

### c) Stages
1. Scaffold Vite + React + TS + Tailwind v4 + vite-plugin-pwa. Done when `npm run build` passes.
2. Curriculum as typed data (modules → exercises → steps with prompts and durations). Done when types compile and content matches Assagioli's sequence.
3. Storage services: progress in localStorage, journal in IndexedDB. Done when reload restores both.
4. Session engine (step state machine, timer, audio/vibration cues). Done when a full session runs start-to-finish.
5. Module map with completion gating + check-in modal. Done when module N is unreachable until N−1 is complete.
6. Evening review + journal + export. Done when entries persist and export downloads as text.
7. PWA manifest, icons, offline shell. Done when Lighthouse installable + offline passes and the built app runs from a static server with network off.

### d) Testing and validation
Manual pilot: run 7 consecutive daily sessions yourself; check session completion, gating,
offline (devtools network off), reload persistence. Threshold: proceed when all stages above
pass; revise if any exercise prompt is ambiguous; abandon nothing — scope is already minimal.

### e) Risks
- **Psychological distress during practice** → check-in gates, pause/ground everywhere,
  referral text with IIP/association links. Contingency: app refuses to start gated modules.
- **Scope creep toward meditation mega-app** → MVP list is contractual; new ideas go to a future file.
- **Data loss on reinstall** → journal export button on every journal screen.
- **Build complexity (SW caching)** → vite-plugin-pwa defaults, `autoUpdate` off for smooth shell updates.

### f) Dependencies
Node 18+, npm registry access at scaffold time only; nothing at runtime (static bundle).
Assumption: single user, personal practice, English.
