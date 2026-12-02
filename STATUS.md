# Gauge

1.5.1 is published and installed. 1.6.0 is in development on `main`: milestone 1 (kept timeline + clock windows) is done and tested — the service now records each watched chat's per-second rates for an hour (`GET /timeline`, a hashed `timelines.json`), and the section's clock row stays on show: it rests flat at zero after a reply, cycles 30s → 5m → 1h by tapping it, and replays a finished chat's curve anchored on when it ended.

## Next

- Milestone 2: prompt processing drawn on the curve (replaces the progress strip).
- Milestone 3: Tree line + headline that sums the subagent tree.
- Milestone 4: bundled price book (models.dev snapshot) + value line.
- Look round with panel-faithful mockups before release; phone Status-tab watch (1.5.1's outstanding check) re-run on the 1.6 page.
