# Gauge

Release: **2.1.0**, built on Token Meter v2.1.0 (`4732904`), with OpenChamber SDK 2.9.0.
The public update path is `mikebuckets171/openchamber-gauge` on `main`.
Work Status and the rail share one feed. Prompt reading has its own progress
and time marks; the output graph, replay and step history remain Token Meter's.
Engine speed, the reply receipt, Mac pressure and ComfyUI use Gauge's readings.
Billed and list prices are separate; the offline book covers 967 models.

2.1.0: the top line names the tool running now, with its elapsed time, and a
compaction from its start to its end. A local engine's step shows only the
engine's own tok/s. The prompt bar and time left count only the uncached work.
Memory Used is Activity Monitor's figure.

Checks before release: type-check, `bun test service` (79 tests), `npm test`
(all suites, including both pages at 900 px and 320 px).

## Next

- Check **Status → Gauge** on the physical iPhone during a tool run: the top
  line should read `Running <tool> · <n>s` and count up each second. During a
  compaction it should read `Compacting · <n>s` until the compaction ends.
  Phone display is not checked on the device yet.
- Check the same two lines on the Mac in OpenChamber 2.9.0 during a real reply.
- The listing email remains on hold.
