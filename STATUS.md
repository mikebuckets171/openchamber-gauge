# Gauge

Release: **3.2.0 — Instrument**, built on Token Meter v2.1.1, with
OpenChamber SDK 2.9.1.
The public update path is `mikebuckets171/openchamber-gauge` on `main`.
Work Status and the rail share one feed. Prompt reading has its own progress
and time marks; the output graph, replay and step history remain Token Meter's.
Engine speed, the reply receipt, Mac pressure and ComfyUI use Gauge's readings.
Billed and list prices are separate; the offline book covers 967 models.

The dial rests with its needle at zero and the arc dark; the last reply's speed
stays as a marker tick on the rim. The needle is a real spring (about 13%
overshoot, settled in about half a second, fixed 1/240 s substeps), so a landing
dips past zero and the power-on sweep overshoots the top before it settles.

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

The dial updates the two existing views. The phone rail and full-screen page
reuse the same bundle. The browser fixtures cover the display and gestures
at 320–1120 px; the manifest and generated bundles are checked before release.

## Next

- Merge the 3.2.0 PR, tag it, and pull the installed extension
  (`~/.config/openchamber/extensions/gauge`).
- On the physical iPhone, check Status during a prompt read, a tool run and a
  compaction, the Gauge tab in the workspace drawer, and Gauge from the
  sessions list's **More** menu. Browser checks do not settle the phone.
- The listing email remains on hold.
