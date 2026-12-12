# Gauge

Gauge is an OpenChamber extension: a chat panel, a status-line card and a small local
service that show how fast a chat is writing, where a reply spent its time, and what the
tokens cost. It reads. It never sends inference, starts a render, or changes a setting.

## Standing rules

- Build and check with bun, not npm: `bun run build`, `bun run type-check`, `bun run test`.
  `test` runs the smoke and regression scripts under `scripts/` plus the bridge tests.
  Finish all builds before starting the suite: rewriting `service/main.js` makes the
  smoke test's service exit, even when the new bundle is byte-identical.
- `panel/main.js`, `status/main.js` and `service/main.js` are built by
  `bunx openchamber-guest-bundle` from `panel/src`, `status/src` and `service`. Edit the
  sources; never hand-edit a built `main.js`.
- This repository is also installed as an OpenChamber extension from git, so a commit here
  can be what his running app loads. Keep releases on tags, and leave installing,
  qualifying and releasing to Michael.
- OpenChamber, Splash and llama-swap are shared services: never restart or stop one as part
  of gauge work, and never touch model routing or the local model's memory from here.
- Phone display is settled only by a check on the physical iPhone; a desktop render does not
  settle the status line.
- Smoothness is measured in-page — requestAnimationFrame deltas inside each guest frame, per
  phase — never from headless screencast frames: the capture path drops frames on its own
  even when the page renders every one (proven with CPU profile and timeline traces).
- Keep the Reduce Motion listener separate from the media query sampled during animation.
  Reading `.matches` mid-frame can suppress that query's `change` event in Chromium.
- A gauge task reports what it measured in numbers, and says what stayed unverified.
