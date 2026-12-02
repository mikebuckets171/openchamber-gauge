# Gauge

1.5.1 is published and installed. 1.6.0 is in development on `main`: milestone 1 (kept timeline + clock windows) and milestone 2 (prompt reading drawn on the clock) are done and tested — the service records each watched chat's per-second rates for an hour (`GET /timeline`, a hashed `timelines.json`), the clock row stays on show (rests flat at zero, taps to cycle 30s → 5m → 1h, replays a finished chat anchored on its end), and a local engine's prompt prefill now rides that same curve in the panel's quiet colour instead of a progress bar.

## Next

- Milestone 3: Tree line + headline that sums the subagent tree.
- Milestone 4: bundled price book (models.dev snapshot) + value line.
- Look round with panel-faithful mockups before release (the pp plateau's colour/height beside decode rates is an open call); phone Status-tab watch (1.5.1's outstanding check) re-run on the 1.6 page.

