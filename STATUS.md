# Gauge

1.6.0 is published: annotated tag `v1.6.0` points to `15219b1`; CI passed on
`main` through `4103dd5`. The installed clone is updated to 1.6.0 and its
service is running. The price book was refreshed from models.dev on 2026-12-02.
`npm test`, `bunx tsc --noEmit`, `against-engine-log.mjs` (4/4), and
`bunx openchamber-guest-check` pass.

- The clock keeps one hour of each watched chat's speed history. Tap to switch
  between 30 s, 5 m and 1 h; completed replies rest at zero and replay anchored
  on their end.
- Prompt reading draws a quiet-grey plateau on the 30-second clock.
- The headline sums the chat and every busy descendant subagent. Each Subagents
  row shows speed, tokens and list value.
- The Model panel separates Billed from At list price, using the bundled price
  snapshot. Unknown models say “no published price”; nothing is fetched at
  runtime.

## Next

- Live `/timeline` through a watched Status panel and the physical iPhone
  Status-tab appearance were not checked before release, per Michael's direction
  to deploy. The service's direct endpoints returned HTTP 200 without a watched
  session. Verify during a future live reply.
- The listing email remains on hold.
- Known limits: a subagent's prompt reading is not drawn on the chat's curve;
  Claude Agent routes need a catalogue model name to get a list value.
