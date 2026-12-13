# Gauge

**State:** active, 3.2.1 shipped. **Done means:** the iPhone Work Status check passes and the listing email is sent or dropped.

Version: **3.2.1 — Instrument**, built on Token Meter v2.1.1, with
OpenChamber SDK 2.9.1.
The public update path is `mikebuckets171/openchamber-gauge` on `main`.
Work Status and the rail share one feed. Prompt reading has its own progress
and time marks; the output graph, replay and step history remain Token Meter's.
Engine speed, the reply receipt, Mac pressure and ComfyUI use Gauge's readings.
Billed and list prices are separate; the offline book covers 967 models.

The dial rests with its needle at zero and the arc dark; the last reply's speed
stays as a marker tick on the rim. The free spring overshoots by 12% and
settles in 0.60 s. The power-on sweep stops at 3° past full. A prompt with
no reported percentage gets a moving amber band and an elapsed clock.

The live speed is the engine's own counter while a local reply streams. oMLX
is read from its own rows — the active-models card on `/admin/api/stats`
(prefill progress, then generated tokens at its 3 s-window rate) — and from
`/api/status` pool totals when those rows are absent; Splash answers `/metrics`
decode batches, llama.cpp `/slots` `n_decoded`. All are read only while one
request is active; the character estimate is the fallback. A landed oMLX reply
is measured from its closing `usage` chunk, the same figures its chat window
shows; llama.cpp and Splash from their `timings` frames. The helper finds the
engine behind llama-swap through `/running`, and oMLX through its own
`/api/status`. The loaded model comes from Splash's serve records, with the
launcher's lock when oMLX's engine answers 401.

Work Status, the rail and Took show one reply average. Step history keeps
the individual speeds. Both charts support keyboard inspection. Chrome and
WebKit fixtures cover 320–1440 px. No totals overlapped at any of 431 widths
tested per browser. Saved replies opened at zero with no entrance motion.
Writing speeds hold for at least half a second. In Chrome at normal speed
and with 4× and 8× CPU slowdown, the digits were still for 61.3% of frames
across complete readings. The dial and trace stop repainting at rest.

## Next

- After the tagged update, check Work Status on the physical iPhone during
  prompt reading, a tool and compaction. Check the Gauge tab in the workspace
  drawer and the full-screen page under **More**.
- The listing email remains on hold.
