# Gauge

1.5.1 is published and installed. 1.6.0 is in development on `main`, three milestones in and tested:

- Kept timeline and clock windows: the service keeps each watched chat's per-second rate for an hour. The clock row cycles 30 s → 5 m → 1 h when tapped, rests flat at zero after a reply, and a finished chat replays anchored on its end.
- Prompt reading on the clock: a local engine's prompt reading is drawn as a plateau on the same curve. Engines that report nothing keep the progress bar.
- Subagent tree: the headline sums every session below the chat that is writing (any depth). The Subagents line shows each member's speed and tokens.

## Next

- Milestone 4: bundled models.dev price book (`scripts/sync-prices.mjs` → `shared/price-book.js`), value at list price beside the billed cost, per-subagent value on the Subagents line, "no published price" when a model is unknown.
- Look round before release: panel-faithful mockups for Michael's picks (copy "Subagents", the member rows, the prompt plateau's colour). Then release: version, CHANGELOG, push, tag, pull into the installed copy, restart the service.
- Still open: the live iPhone Status-tab look (1.5.1's check, re-run on 1.6); `/timeline` through a live host (tests use a fake host); the subagent's own prompt reading is not on the chat's curve yet.
