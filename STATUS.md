# Gauge

Release: **2.0.1**, built on Token Meter v2.1.0 (`4732904`), with OpenChamber SDK 2.9.0.
The public update path is `mikebuckets171/openchamber-gauge` on `main`.
Work Status and the rail share one feed. Prompt reading has its own progress
and time marks; the output graph, replay and step history remain Token Meter's.
Engine speed, the reply receipt, Mac pressure and ComfyUI use Gauge's readings.
Billed and list prices are separate; the offline book covers 967 models.

Work Status shows current speed, the clock or progress bar, and eight usage
counters before any tap. The rail starts with output history, session totals
and step history open. Gauge's steady dot, easing and tap-open Took, Model
and Memory rows remain. Current speed settles at zero; the last step is separate.

Verified both installed pages in OpenChamber 2.8.2 during a real reply:
both showed the eight counters; the rail displayed the curve and 859 steps.
A finished chat showed `0 tok/s now` beside `Last step 18.8 tok/s`. A new host
window initially showed empty panes; both views displayed after a webview reload.
Chromium and WebKit passed at 900 px and 320 px, including Reduce Motion.
Build, type-check, `npm test`, 47 service tests and the package check passed.

## Next

- Check 2.0.1 in OpenChamber 2.9.0 during a real reply: Work Status, the rail,
  and the service after the app's new server-process change. The 2.8.2 checks
  above do not cover 2.9.0.
- Check **Status → Gauge** on the physical iPhone during a reply. Phone-width
  WebKit passed; this Mac's iPhone Mirroring is still at first-time setup.
- The listing email remains on hold.
