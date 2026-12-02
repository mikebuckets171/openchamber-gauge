# Gauge

1.5.1 is published and installed. 1.6.0 is in development on `main`, four milestones in and tested:

- Kept timeline and clock windows: the service keeps each watched chat's per-second rate for an hour. The clock row cycles 30 s → 5 m → 1 h when tapped, rests flat at zero after a reply, and a finished chat replays anchored on its end.
- Prompt reading on the clock: a local engine's prompt reading is drawn as a plateau on the same curve. Engines that report nothing keep the progress bar.
- Subagent tree: the headline sums every session below the chat that is writing (any depth). The Subagents line shows each member's speed, tokens and list value.
- Value at list price: each settled step's tokens are priced from the bundled models.dev snapshot (`shared/price-book.ts`), shown beside the billed cost. A subscription route is valued at its native provider; a model with no published price says so.

## Next

- Look round before release: panel-faithful mockups for Michael's picks (labels "Cost this chat" / "At list price", the plateau colour, the member rows' wording).
- Release: `npm run sync-prices` first (renews the price snapshot), then version, CHANGELOG, push, tag, pull into the installed copy, restart the service.
- Still open: the live iPhone Status-tab look (1.5.1's check, re-run on 1.6); `/timeline` and the value fields through a live host (tests use a fake host); a subagent's own prompt reading is not on the chat's curve yet; a Claude chat through the agent route has no list price unless its model name matches the catalogue.
