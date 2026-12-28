<p align="center">
  <img src="docs/gauge-hero.webp" width="720" alt="Gauge reads a prompt in amber, writes in blue, runs a tool in violet and lands at an average of 45.9 tok/s. The needle returns to zero.">
</p>

<h1 align="center">Gauge</h1>

<p align="center"><b>A precision instrument for watching a chat think.</b><br>
How fast the model is writing, where the reply spent its time, and what it cost.</p>

<p align="center">
  <a href="#install">Install</a> · <a href="#what-you-see">What you see</a> · <a href="#how-it-measures">How it measures</a> · <a href="CHANGELOG.md">Changelog</a>
</p>

---

Gauge is an OpenChamber extension: a dial in
**Work Status**, a full meter in the rail, and a small local service that reads
your local engine (oMLX, Splash, llama.cpp, llama-swap) and OpenCode's own step
events. It only reads. It never sends inference, starts a render or changes a
setting.

## What you see

<table>
<tr>
<td width="50%" valign="top"><img src="docs/state-reading.png" alt="Reading the prompt"><br>
<b>Reading.</b> From the moment you send until the first token. An amber light
sweeps the arc while the clock counts; when the engine reports progress, the arc
fills to a real percentage. Gauge never invents one.</td>
<td width="50%" valign="top"><img src="docs/state-writing.png" alt="Writing"><br>
<b>Writing.</b> The needle follows the live speed. The number holds for half
a second so you can read it. An estimate is marked <code>tok/s est.</code></td>
</tr>
<tr>
<td valign="top"><img src="docs/state-tool.png" alt="Running a tool"><br>
<b>Running a tool.</b> A violet comet circles the arc and the number becomes the
tool's running time. The trace keeps the colour of what really happened at each
moment.</td>
<td valign="top"><img src="docs/state-landed.png" alt="Reply landed"><br>
<b>Landed.</b> A green crest, then the needle parks at zero. A tick on the rim
keeps the reply average, and a receipt says how long it took and how many
tokens it wrote.</td>
</tr>
</table>

**Work Status and the rail** keep the dial and eight readings in view after
the reply finishes. **In** is fresh input. **Out** and **Think** add up to
**Total out**. **Cache** counts reused input and **Cache hit** gives its
share of the prompt. **TTFT** is the latest step's time to first token.
**Consumed** counts all input and output, including subagents.

Tap the dial in **Work Status** for the speed graph, **Took** (reading,
waiting, writing and tools), **Model** and the price. Expand **Model** for
the token percentages and cache writes. The details stay open until you tap
again or switch chats. **Memory** appears in local chats on Mac. Amber or red
pressure gets a row even with details closed, including in cloud chats.
Collapsing the host section stops live updates.

**Cloud starts** show the usual wait once this chat has five timed steps on
the same provider and model. Gauge uses the median of the last 50 qualifying
steps. **Slower than usual** appears at or above the 90th percentile and at least a
second above the median. A reasoning event switches the dial to **Thinking**,
with elapsed seconds or an estimated speed. If a stream stays open for 700 ms
without a visible part or an engine reading, **Still writing** counts the time
since the gap began. A tool gets its own clock once it starts running.

**The rail** opens **Output history**, **Step history** and **Cost**.
**Session details** opens to token percentages, cache writes and subagents. Zoom with
the range buttons or by scrolling. Pick a subagent to filter its steps.
Tap a bar or use the arrow keys to inspect its speed and time. Clear the
selection with **Clear** or Escape. **Open in chat** goes to the message in
the owning chat, including a subagent's. It appears when OpenChamber supports
message links and the step has a message ID. Opening a chat leaves the
full-screen page; if a message was removed, the host opens the chat at the end.

**On the phone**, Gauge is a tab in the workspace drawer and a full-screen page
under the sessions list's **More** menu.

**Reduce Motion** keeps every reading as a finished still: no sweep, spring,
comet or rolling digits.

## Install

Open **Settings → Extensions**, paste this repository's URL into **Folder, ZIP,
or URL**, and choose **Add**:

```
https://github.com/mikebuckets171/openchamber-gauge
```

Approve Gauge when it asks. Version 3.3 adds the `sessions` permission for
**Open in chat**. The existing service approval lets Gauge read the local
OpenCode feed. Gauge also asks once to add its plugin to OpenChamber's
OpenCode. The plugin supplies local prompt progress and engine speed.
Without it, Gauge uses elapsed time and an estimated live rate. Approving an
update keeps your saved readings. The repository includes the built JavaScript,
so a Git install needs no dependency install or build.

Then turn **Gauge** on under **Work Status → Choose sections**, or select
**Gauge** in the rail to open the full meter.

### What it needs

- OpenChamber 2.7.0 or newer, with Gauge approved in **Settings → Extensions**
- Node.js 22 or newer
- OpenCode 2.0.25 or newer and a local engine (oMLX, Splash, llama.cpp's server
  or llama-swap) for prompt progress and engine speed; cloud models get
  everything else
- macOS for the memory row; ComfyUI on 127.0.0.1 (:18188, :8188 or :8000) for the
  render row

## How it measures

**Local live speed** comes from the engine's own counter while a reply streams: oMLX's
per-request rows (matched to this reply by its `X-oMLX-Request-ID`, so a second
chat on the same engine never mixes in), Splash's `splash_decode_output_tokens_total`
in `/metrics`, or llama.cpp's `n_decoded` per slot in `/slots`. Splash can
write several tokens per decode step. Gauge takes differences only across
samples with a single request decoding. If the counter is missing or shared,
Gauge falls back to Token Meter's estimate from streamed output over the last
three seconds, calibrated against completed steps.

**Cloud live speed** starts with a three-second estimate. Gauge learns how many
tokens a visible character represents separately for thinking and answer text
on each provider and model. It then uses up to five seconds of output and
keeps the estimate within 25% of the recent moving average. That limit applies
only to live estimates. The dial scales to the 90th percentile of up to 60
recent speeds on the same route, with room above it for faster steps.

**The reply average** is the same in Work Status, the rail and the receipt
details. Gauge divides the tokens from rated steps by the sum of those steps'
generation times. The receipt also includes tokens from unrated steps. To
check one step, tap its bar in **Step history**.

**Local steps** use the engine's closing rate, such as the `timings` Splash
writes to its `Done` log. A step with no engine reading stays unrated. A late
reading for the final step updates both the step and the reply average.

**Cloud steps** use OpenCode's time from first token to stream end. That
includes time spent generating a tool's arguments before the tool runs.
If the first-token timestamp is missing, Gauge can use the first visible part.
A burst shorter than one second uses the whole call to avoid a spike. Without
a stream-end event, Gauge excludes time spent running tools. A window under
150 ms carries no rate. The timing rules live in `service/src/speed.js`.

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

<details>
<summary><b>Connection and local data</b></summary>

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

</details>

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
sample session. Choose **Play reply** to see prompt reading, writing, a tool,
thinking, a quiet stretch and completion, or pick a single state. The pages stay mounted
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
