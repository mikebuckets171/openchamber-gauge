# Gauge

Gauge shows how fast an OpenChamber chat is writing, where the reply spent its
time, and what the tokens cost. [Gauge 2.1.0](https://github.com/mikebuckets171/openchamber-gauge/tree/v2.1.0)
uses the output meter and step history from
[Token Meter v2.1.0](https://github.com/omkardamame/openchamber-token-meter/tree/v2.1.0).

Gauge reads; it never sends inference, starts a render or changes a setting.

## What it shows

- **Work Status** shows the dial, the thin clock and eight
  counters: fresh input, output, reasoning, total generated, cached input,
  cache hit rate, time to first token and total consumed. During writing the
  dial reads **tok/s now**. When the reply finishes it shows the average and
  stamps a receipt with time and tokens. A dropped connection shows a dash.
- **Tap the speed** to unfold Gauge's **Took**, **Model** and **Memory** rows.
  Took has the reply's time breakdown and the matching step's engine speed.
  Model has billing and cache details. A Mac pressure warning can show its row
  while the other facts stay folded.
- **The top line** names what the chat is doing now with its elapsed time:
  **Running shell · 12s** while a tool runs, **Compacting · 40s** from the
  start of a compaction to its end. Nothing else is added to the line.
- **The clock** cycles through **30s → 5m → 1h**. Writing uses Token Meter's
  live output samples, including subagents. While a prompt is being read,
  the amber dial arc and percentage count only uncached work. Amber marks
  under the trace show when it happened; prompt tokens never raise the
  curve. The violet chase shows a running tool, and the pink arc shows
  ComfyUI progress when the chat is idle.
- **The rail** opens with the large dial, **Output history**, **Step history**
  meters and **Session details**. Use the range buttons or scroll over a chart
  to zoom. Tap a step for its reading, drag through zoomed history, or select
  a subagent to filter its steps. Folding Output history brings back the thin
  clock. **Cost** separates billed and list prices. An older recording opens
  on its own **ended** axis.
- **On the phone**, Gauge is also a tab in the workspace drawer. Open the
  full-screen **Gauge** page from **Extension pages** on desktop or the
  sessions list’s **More** menu on the phone. It shows the same readings and
  opens Cost by default.

Reduce Motion shows the same readings without the needle spring, the chase,
the landing sweep or the step and counter animations.

## What it needs

- OpenChamber 2.7.0 or newer, with Gauge approved in **Settings → Extensions**:
  the approval is what lets Gauge's service read this app's sessions, and it is
  what hands the service the address to read them from
- OpenCode 2.0.25 or newer for the prompt reading; other versions keep the rest
- Node.js 22 or newer
- a local llama.cpp engine for the prompt reading: llama.cpp's own server,
  llama-swap in front of one, or Splash in front of either
- macOS for the memory row; ComfyUI (any of 127.0.0.1:18188, :8188 or :8000) for
  the render row

## How it measures

**Live speed** is the local engine's own counter while a reply streams: Splash's
decode batches in `/metrics`, or llama.cpp's `n_decoded` per slot in `/slots`.
The helper reads it only while exactly one request is decoding, so the number
belongs to this reply; when the engine cannot be read, or another request shares
it, Gauge falls back to Token Meter's estimate from streamed output over the
last three seconds, calibrated against completed steps. It includes generating
subagents. Each finished step has its reported token count.

**A step's speed** (the last step, and the rail's step bars) has one rule
(`service/src/speed.js`). A local engine (Splash, llama-swap, llama-server or
llama.cpp) gives its own tokens per second, from the engine's final `timings`:
the figure Splash writes in its `Done` log. That figure is the step's speed
and its span. A local step whose figure never arrives has no speed, rather than
a number counted from the stream's clock. Any other step is timed from its
call's start to its end, less the tools it ran, and a span under 150 ms carries
no rate. A cloud step therefore includes the wait for its first word, and a
burst of text cannot spike it. While a local step is still writing, the headline
shows an estimate from its streamed text, marked as estimated, until the
engine's figure arrives.

**The prompt reading** comes from the engine's own `return_progress` frames:
llama.cpp's server puts the prompt's progress on the stream when a request asks
for it, with `total`, `cache`, `processed` and `time_ms`. A small plugin
OpenChamber adds to its OpenCode adds `return_progress: true` to a streaming
request to an engine it recognizes, watches that same response for
`prompt_progress` frames until the reply starts, and writes the counters to
`~/.cache/gauge/prompt-progress`. It keeps watching to the reply's last frame
for the engine's `timings`, and writes those too, for 15 seconds. The service
reads that folder. No prompt, reply, header, key or raw session or model id is
written: both are hashes, and the bytes of the reply pass through unchanged.

Which engines are asked is decided without guessing and without a credential. A
provider named for one (`splash`, `llama-swap`, `llama-server`, `llama.cpp`) is
asked at once. Any other provider on a loopback `/v1` is asked only after its own
`GET /props` answers with llama.cpp's server properties. An engine behind an API
key answers 401 and Gauge does not go looking for that key: what not asking costs
is the prompt line for that one provider, and nothing else. LM Studio and Ollama
are never asked — Ollama runs llama.cpp inside but answers with an API of its own,
which knows neither option. A probe runs behind the request, never inside it: a
chat is never made to wait for one, and while a probe is still running that
provider's requests leave exactly as OpenCode wrote them. A yes is kept for five
minutes; a no, or a probe that never answered, is re-asked after thirty seconds.

**The receipt** is the turn from its start to its end, without the time spent
waiting on you for a permission or an answer. `writing` is the time words were
arriving and `tools` is the time tools ran; `reading` is the engine's own
prefill time when the service observed prompt frames for a local llama.cpp chat;
`waiting` is what is left, the model before
its first word and between steps. A cloud reply has no `reading` slice: that time
is inside `waiting`.

The time a permission or a question sat open is yours, so it is outside the
receipt and listed separately as `Waiting on you`. A question's own tool call
is not counted as a tool running while the form is open.

**Billed** is the cost OpenCode recorded; a subscription can report zero.
**At list price** values the tokens using the bundled published rates. Unknown
models say `no published price`; a mixed session shows a `≥` subtotal for the
priced steps. Billed costs and manual rate comparisons never supply a list price.

**The render** is read from ComfyUI's own job list (`/api/jobs`). The step
counter appears when ComfyUI broadcasts its progress, which it does for a job
queued without a `client_id`.

**The model** is the one the chat is on. Both pages tell the service which
model the chat has selected, and the step events name the model that actually
ran, so the row is right before the first step and after a model switch. The
local engine's own reading comes from Splash's own status (`/status`) and sits
behind the line: Splash's launcher writes a `serve-PORT.json` record for every
server it starts, so the service knows which port to ask and which process
should answer on it. A record outlives its server, so each one is checked
twice: the process must still be alive, and the server on that port must
report the same process and port. Gauge shows the loaded model and quantization
only when Splash reports them. Nothing is started, stopped or loaded to read it.

**The memory** is read from `vm_stat` and `sysctl`: the kernel's own pressure
level, never one inferred from occupancy, and Activity Monitor's "Memory Used":
installed memory less the free, speculative and file-backed pages
(`service/gauge.ts`, `parseVmStat`). Activity Monitor's own app, wired and
compressed figures are shown beside it in its footer; their sum is about 1.4 GiB
under its Memory Used on this Mac, so it is not the figure.

## Connection and local data

OpenChamber hands the service what it needs to read: the address of its own
OpenCode, and a token that names this extension. One authenticated event stream
feeds both pages. They read `/state` through the host's service bridge; the
strip requests just the fields it draws, and the rail keeps its copy of the step
list until it changes. The service never reads OpenChamber's settings for a client
token or a UI password, never scans for a port to guess at, and sends nothing to
an address OpenChamber did not name. Redirects are not followed.

Gauge keeps its own numbers — bounded session IDs, model names, token counts,
cache totals and list values — in a `state.json` inside the data folder
OpenChamber creates for this extension. An hour of speed per watched chat sits
beside it in `timelines.json` (hashed session IDs, times and speed numbers
and prompt-time markers). `graphs.json` stores the output samples for replay,
keyed by hashed session ID, with a 200-record and 16 MiB limit. Existing 1.x
receipts stay readable. The old mixed prompt/output trace is never treated as
generated output. That folder survives restarts and updates
and is deleted with the extension. A service whose own file changes on disk
leaves so OpenChamber starts the new one, which is what keeps a folder updated
by hand from running an old service behind a new page. Before 1.0 the file sat beside the service,
inside the installed package; a service that finds such a file reads it once and
removes it, so an existing install keeps its last turns and its learned
calibration. Nothing saved is the content of a prompt or a reply, and the
prompt-progress plugin's separate cache holds hashed identifiers rather than raw
session and model IDs.

The memory reading is two system commands the manifest names up front
(`/usr/bin/vm_stat` and `/usr/sbin/sysctl`), on macOS only. The service runs with
your user account's access; it is not sandboxed.

## Install

Open **Settings → Extensions**, paste this repository's URL into **Folder, ZIP,
or URL**, and choose **Add**:

```
https://github.com/mikebuckets171/openchamber-gauge
```

Approve Gauge when it asks: that approval is what lets the service read your
sessions, and what makes OpenChamber hand it the address to read them from. The
extension also asks once to add its plugin to OpenChamber's OpenCode, which is
how the prompt reading works; without it, everything else still shows. Approving
an earlier Gauge again keeps its numbers — 1.0 reads the file the earlier one
wrote and moves them where 1.0 keeps them. The built JavaScript files are in the
repository, so a Git install needs no dependency install and no build.

Then turn **Gauge** on under **Work Status → Choose sections**, or select
**Gauge** in the rail to open the full meter.

## Verify

Build first with `bun run build`, then run the tests. Rebuilding while the
smoke suite is running makes its service exit through the normal update watcher.

```
bun run test      # built service, pages (headless Chrome), pricing, recordings and plugin
bun test service  # the parsers behind the readings, and the receipt's arithmetic
```

`bun run sync-prices` renews the list prices from models.dev before a release (MIT
License; the snapshot ships in `shared/meter-book.js`, and nothing is fetched at
runtime).

`bun run preview` serves the built pages at `http://127.0.0.1:4176` with a
sample session. Choose **Play reply** to go from prompt reading through writing
and a tool pause to completion, or pick a single state. The pages stay mounted
and use the phone's `srcdoc` bridge. Use **Full-screen preview** and **Light
preview** for the other layouts. The preview does not install Gauge or connect
to your chats.

`node scripts/against-engine-log.mjs` checks the numbers against the engine
itself: every reply Gauge closed on a local engine's own figure is looked up in
Splash's log (behind llama-swap by default; `--log` and `--state` name other
files), and each must be a `Done` line there, to the decimal. It reads two files
and changes nothing.

## Credits and licence

The strip, rail, output collector, charting, recordings and price resolution
are adapted from [Token Meter v2.1.0](https://github.com/omkardamame/openchamber-token-meter/tree/v2.1.0)
by Omkar Damame (MIT). Gauge also builds on
[Live TPS](https://github.com/wwwzzzxxx/openchamber-live-tps) by wzx (MIT).
Gauge's prompt-progress plugin is ported
from [MLX Scope](https://github.com/mikebuckets171/mlx-scope-openchamber)'s
OpenCode helper, MIT licensed, with its chat-delivery observer removed.

Gauge is MIT licensed too. See [LICENSE](LICENSE).
