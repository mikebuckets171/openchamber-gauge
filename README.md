# Gauge

A `Gauge` section for OpenChamber's Work Status panel: how fast your chat is
being delivered, what the engine is doing right now, and — on a Mac — what the
machine is using.

Gauge reads; it never sends inference, starts a render or changes a setting.

## What it shows

![The opened section after a cloud reply, the live speed trace above a memory warning, and a local engine's prompt reading drawn on the clock](docs/gauge.jpg)

At rest Gauge is one line: the speed, and the state beside it. Under it is the
clock: the last 30 seconds of speed, and a tap on it cycles 5 minutes and an
hour. Once a reply is over the clock rests flat on the floor at zero, and a chat
that has been quiet for a while replays its last reply, ending where it ended. A
tap on the top line opens
three more, each with one value; a tap on one of those opens what is behind it,
one at a time. A second tap on the top line folds everything away, and the
section always starts folded. The one line that shows itself on a folded section
is Memory, when the Mac's memory is under amber or red pressure.

| | |
|---|---|
| headline | the speed of the step being written (one model call), or of the last step that has one, or while subagents write, the sum of the chat's and its subagents' speeds; once the reply is over, the speed it ended at, greyed and labelled `Last reply`. The dot is lit while the chat works and stays steady. The state sits on the right: `running tool`, `waiting for permission`, the prompt a local llama.cpp chat is reading (`reading prompt 40% · 6.0s left`), `compacting` while the chat rewrites its own history, or the ComfyUI render running now (`render 8 / 20 · 30s · 1 queued`). A watched chat with nothing to report says `no reply yet`, and the dot goes quiet when the chat has nothing to say |
| curve | a thin full-width chart with a light flat fill, like the panel's own resource charts, showing the last 30 s of what the headline said while words were arriving, and a local engine's prompt reading as a flat grey plateau. The line drops to the floor during a tool pause and folds away when the reply finishes, even if the window still holds earlier speed |
| progress bar | shares the curve’s spot. Prompt reading gets the curve on the 30-second window, and the bar on the other windows or when the engine reports nothing. A separate ComfyUI render can show its progress when the chat is quiet; it never takes the curve away from a writing chat |
| `Took` | how long the last reply took (`48s`). Behind it: the receipt, a bar cut into `reading`, `waiting`, `writing` and `tools` that add up to the whole reply; what most of the time was (`writing`); the reply's average speed over its steps (`measured` when the engine or the provider reported token counts, `estimated` otherwise); and the time to the first word |
| `Model` | the name of the model the chat is on (`MiniMax-M3.1-Flash`). Behind it: what the chat has cost (`Billed`), what the same tokens cost at published list prices (`At list price`, with any step left out of the figure named), the cache hit rate of the last settled step and of the whole conversation, the model the local engine holds with its quantization (`this model · IQ3_XXS` when it is the chat's own), and the full identifier |
| `Subagents` | while a subagent below the chat is busy, the tokens the chat's subagents have written so far. Behind it: each one's speed, its tokens and its list value |
| `Memory` | the Mac's memory in use (`41.2 GB`); amber at a kernel warning, red at a critical level. Behind it: the meter, the total, the swap in use and the pressure level. A machine that is not a Mac gets no Memory line at all |

A reading that is missing is a dash. A job never adds a line: it is said in the
headline. A wording too long for the headline — a notice, or a state that does
not fit beside the number — is read in full in the curve's spot. A turn longer
than a minute is read as minutes (`2m 5s`). Nothing needs a mouse; the hover
text is a duplicate of what a tap shows. On a phone, where OpenChamber 2.7.1
shows the section in its Status tab, tap targets are at least 44 px tall. The
speed stays on the left as the prompt bar gives way to the curve and a tool
takes over. Each handoff eases once. Loading the section or switching chats
shows the current reading directly. With Reduce Motion on, the number and
curve update as measured snapshots; neither moves between readings.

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

**Speed** is the speed of one step: one call to the model. An agent turn can
run for hours across many steps and more than one model, and an average over
all of it says little about what the chat is doing now, so the headline follows
the step.

- A step on a local llama.cpp engine (Splash included) reads **the engine's own
  figure**: the `timings` llama.cpp's server puts in the last frame of every
  streamed reply, tokens written over the time from the first token to the
  last. It is the same number Splash writes in its log (`Done · 49.9 tok/s`).
  While such a step is still writing, Gauge estimates it from the characters
  arriving (`characters ÷ 4`, corrected toward the model's real ratio), over
  the same span.
- Every other step, a cloud model's included, is **timed from the start of its
  call to its end, less the tools it ran**: its reported tokens over that time.
  Some providers send a step's text in one burst, so the span the words arrived
  in is not a speed (a 370-token step that landed in 0.59 s of a 6.3 s call
  would read 624 tok/s; timed this way it reads 59). A cloud step has no speed
  until its call ends, so the headline keeps the last step's until then.

Between steps the last step's speed stays, grey, beside what is happening.
LM Studio and Ollama send no `timings`, so their steps are timed like a cloud
model's.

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
prefill time, known only for a local llama.cpp chat and only while a Work Status
panel was open to take the reading; `waiting` is what is left, the model before
its first word and between steps. A cloud reply has no `reading` slice: that time
is inside `waiting`.

The time a permission or a question sat open is yours, so it is outside the
receipt and listed after it as `waiting on you`. When it outweighs every slice,
the line counts the whole stretch (`1h 5m`) and, behind it, `Mostly`
reads `waiting on you`. A
question's own tool call is not counted as a tool running while the form is
open.

**The cost** is the sum of what each step's event reported. A provider that
reports none, such as a local engine or a subscription, shows a dash.

**The render** is read from ComfyUI's own job list (`/api/jobs`). The step
counter appears when ComfyUI broadcasts its progress, which it does for a job
queued without a `client_id`.

**The model** is the one the chat is on. The status page tells the service which
model the chat has selected, and the step events name the model that actually
ran, so the row is right before the first step and after a model switch. The
local engine's own reading comes from Splash's own status (`/status`) and sits
behind the line: Splash's launcher writes a `serve-PORT.json` record for every
server it starts, so the service knows which port to ask and which process
should answer on it. A record outlives its server, so each one is checked
twice: the process must still be alive, and the server on that port must
report the same process and port. A server that is stopped, recovering, or that
has released its weights says so, and then that entry is a dash.
Nothing is started, stopped or loaded to read it. That reading is Splash's own:
an engine run without Splash leaves it a dash.

**The memory** is read from `vm_stat` and `sysctl`: the kernel's own pressure
level, never one inferred from occupancy, and Activity Monitor's "memory used"
(app memory + wired + compressed).

## Connection and local data

OpenChamber hands the service what it needs to read: the address of its own
OpenCode, and a token that names this extension. The service reads OpenCode's
event stream at that address with that token, and posts each watched chat's
reading back through the same channel — which is how an open section gets its
numbers without asking for them four times a second. A host that does not take
those posts leaves the page asking for them itself, and the section looks and
behaves the same. The service never reads OpenChamber's settings for a client
token or a UI password, never scans for a port to guess at, and sends nothing to
an address OpenChamber did not name. Redirects are not followed.

Gauge keeps its own numbers — bounded session IDs, model names, token counts,
cache totals and list values — in a `state.json` inside the data folder
OpenChamber creates for this extension. An hour of speed per watched chat sits
beside it in `timelines.json` (hashed session IDs, times and speed numbers
only). That folder survives restarts and updates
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

Then turn **Gauge** on in the chat's **Work Status** panel, under **Choose
sections**.

## Verify

Build first with `bun run build`, then run the tests. Rebuilding while the
smoke suite is running makes its service exit through the normal update watcher.

```
npm test          # smoke, regressions, page smoke, cache and the OpenCode plugin
bun test service  # the parsers behind the readings, and the receipt's arithmetic
```

`npm run sync-prices` renews the list prices from models.dev before a release (MIT
License; the snapshot ships in `shared/price-book.ts`, and nothing is fetched at
runtime).

`node scripts/mount-preview.mjs` writes a scratch page, to a temporary file by
default, that mounts the real built page in frames of a fake host answering the
way OpenChamber's proxy does. Open `index.html` for individual states,
`photo.html` for the README photograph, or `reply.html` to play a reply through
prompt reading, writing, a tool pause and finishing. The replay keeps the same
section mounted, so an open detail and a transition in progress behave as they
would during a chat.

`node scripts/against-engine-log.mjs` checks the numbers against the engine
itself: every reply Gauge closed on a local engine's own figure is looked up in
Splash's log (behind llama-swap by default; `--log` and `--state` name other
files), and each must be a `Done` line there, to the decimal. It reads two files
and changes nothing.

## Credits and licence

Gauge's speed measurement, its curve, its calibration and its cache accounting
come from [Live TPS](https://github.com/wwwzzzxxx/openchamber-live-tps) by
wzx, MIT licensed, with changes: the floating panel is gone, and the Mac,
prompt and render readings are new. Gauge's prompt-progress plugin is ported
from [MLX Scope](https://github.com/mikebuckets171/mlx-scope-openchamber)'s
OpenCode helper, MIT licensed, with its chat-delivery observer removed.

Gauge is MIT licensed too. See [LICENSE](LICENSE).
