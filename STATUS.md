# Gauge

Release: **2.2.0**, built on Token Meter v2.1.1, with OpenChamber SDK 2.9.0.
The public update path is `mikebuckets171/openchamber-gauge` on `main`.
Work Status and the rail share one feed. Prompt reading has its own progress
and time marks; the output graph, replay and step history remain Token Meter's.
Engine speed, the reply receipt, Mac pressure and ComfyUI use Gauge's readings.
Billed and list prices are separate; the offline book covers 967 models.

2.2.0: the live speed is the engine's own counter while a local reply streams
(Splash `/metrics` decode batches, llama.cpp `/slots` `n_decoded`), read only
while one request is decoding; the character estimate is the fallback. The
helper finds the engine behind llama-swap through `/running`.

2.1.1: ported Token Meter v2.1.1's number fixes. Live t/s no longer spikes
8–12× (uncapped calibration across tool input, skipped on unstreamed tool
calls, ratio clamped above 1 unless reasoning was reported). The last-step line
shows generated tokens, not the whole bill. Thinking is split out of output when
a provider reports `reasoning: 0` but streams reasoning text.

Checks before release: type-check, `bun test service` (88 tests), `npm test`
(all suites, including both pages at 900 px and 320 px).

## Next

Setup 2026-12-08: `AGENTS.md` added. `.openchamber/project.json` adds actions **Build**, **Type-check** and **Tests** and a `bun install` worktree setup. `bun run test` ends with 1 failure, in the live-line scenario `and a turn that may have ended unseen is not held open` — it was already failing before this setup pass and is untouched by it.

- Check **Status → Gauge** on the physical iPhone during a tool run: the top
  line should read `Running <tool> · <n>s` and count up each second. During a
  compaction it should read `Compacting · <n>s` until the compaction ends.
  Phone display is not checked on the device yet.
- Check the same two lines on the Mac in OpenChamber 2.9.0 during a real reply.
- The listing email remains on hold.
