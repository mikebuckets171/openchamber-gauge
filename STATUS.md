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

The `design/instrument` branch has the new strip and rail, SDK 2.9.1, the
phone rail opt-in and a full-screen page. Preview and proof use the bundled
guest pages with sample readings. Build, type-check, package validation and the
full test suite passed. Chromium and WebKit checked 320–1120 px viewports.

- Qualify the branch in OpenChamber. On the physical iPhone, check Status
  during a tool run and a compaction, the Gauge tab in the workspace drawer,
  and Gauge from the sessions list’s **More** menu. Browser checks do not
  settle how the phone renders the extension.
- The listing email remains on hold.
