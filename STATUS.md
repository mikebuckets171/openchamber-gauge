# Gauge

1.5.1 is installed. The 1.6.0 release commit is prepared locally, not published.
All four milestones and the look-round picks are in; the price book was refreshed
from models.dev on 2026-12-02. `npm test`, `bunx tsc --noEmit`,
`against-engine-log.mjs` (4/4), and `bunx openchamber-guest-check` pass.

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

- Before publishing, verify `/timeline` and the value fields through a live
  OpenChamber host, and inspect the Status tab on the physical iPhone during a
  live reply. No Gauge service was active and iPhone Mirroring was closed here,
  so neither live check is verified yet.
- Then push `main`, create annotated tag `v1.6.0`, watch CI, update the installed
  clone with `git pull --ff-only`, and reload the Work Status panel. The listing
  email remains on hold.
- Known limits: a subagent's prompt reading is not drawn on the chat's curve;
  Claude Agent routes need a catalogue model name to get a list value.
