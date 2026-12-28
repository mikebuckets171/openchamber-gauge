# Changelog

## 3.4.0 (unreleased)

- Work Status and the rail keep the large dial and eight readings visible
  after the reply ends. Tap for the graph and reply details. The needle
  returns to zero and a small rim marker shows the reply average.
- The scale follows recent speeds for the active provider and model. Cloud
  estimates learn separately from thinking and text. **Still writing** shows
  elapsed time while the model generates out of sight.
- Cloud steps use OpenCode's first-token and stream-end timestamps, with a
  whole-call fallback for short bursts. A late local engine reading updates
  the last step and the reply average together.

## 3.3.0

- Work Status rests on one line. The dial and trace expand for the turn and
  shrink eight seconds after it ends. Tap for totals, list price and billed
  cost. Memory stays out of cloud chats unless pressure rises.
- Cloud starts use recent waits for the same provider and model. A slow
  start changes the wording, and reasoning gets its own timed phase.
- Tap a step to inspect it, then use **Open in chat** to see its message.
  This works for subagents too and adds the `sessions` permission. Output
  history, Step history and Cost start open. Session details starts closed.
- The live rate and graph use the engine reading. Splash now counts output
  tokens across speculative decoding steps and skips shared samples. Final
  averages still use the engine's closing timings. The log checker understands
  both dated and time-only `Done` lines.
- Refreshed the offline prices to 1,050 models, including GPT-6.3 Astra and
  Claude Opus 5.6. Built with OpenChamber SDK 2.12.1.

## 3.2.1

- **Reading without a percentage** now lights the whole track in dim amber.
  A brighter band travels across it and the needle lifts a few degrees. The
  band fades where it is when real progress arrives. Reduce Motion keeps the
  track still and the needle at zero.
- **One reply average** in Work Status, the rail and Took. Tap a bar in Step
  history to see that step's speed. Opening the facts moves the receipt into
  Took instead of showing it twice.
- The dial has one needle and a stop just past full scale. Phase colours ease
  through the handoff. Writing speeds hold for half a second, with a short
  roll for the digits that changed. The green finish light fades if another
  prompt starts and stays off when a render takes over.
- Stronger contrast on light backgrounds, quieter chart labels and fewer
  redraws when the same steps arrive again.
- Charts support keyboard inspection. Session totals fit the narrow column
  on tablets. Long tool names keep the section arrow in view.
- Closing sections and opening the budget form move smoothly in WebKit.
  Switching on Reduce Motion stops an entrance already in progress.
- Budget fields keep what you type and focus the first invalid amount.
- Saved replies open at rest. Long durations keep whole minutes, and the
  expanded subagent list shows complete names and costs.
- New README animation and four uncropped examples.

## 3.2.0

- **Reading has its own state.** From the moment you send until the first word,
  the dial says the prompt is being read: an amber light sweeps the arc and the
  number counts the seconds. When the engine reports progress, the arc fills to
  a real percentage. It never shows the previous step's speed while waiting, and
  never invents a percentage. The same holds after a tool returns.
- **Prompt reading and speed match oMLX.** Gauge picked oMLX's per-request row
  by counting rows, so with a second local chat in flight it recorded nothing,
  or the other chat's prompt. Rows are now matched by `X-oMLX-Request-ID`. On
  five live replies Gauge's speed equalled oMLX's own to the decimal. Reading
  times varied with the polling interval. The engine's prefill time fills in reads
  shorter than one poll.
- **A tool shows its running time**, in violet, instead of a bright "0 tok/s";
  compaction likewise.
- **Digits roll like an odometer**: each digit is clipped to its own window, so
  no ghost glyphs sit above the number and no two glyphs overlap mid-roll.
- **No empty frame when writing starts**: the percentage rolls straight into
  the speed while the colour eases from amber to blue.
- The lit arc ends at the needle; the trace keeps the colour of what happened at
  each moment (writing, reading, tool), and only its head takes the current one.
- The small dial is no longer cut off on its left edge; the landing receipt
  slides open instead of pushing the counters down; the entrance draws one
  needle.
- One unit (tok/s) and one set of state words everywhere, round chart ticks,
  whole cache-hit percentages, and the reply average built from the engine's
  own step figures when every step has one.
- README rewritten with an animated hero and a picture of each state.

## 3.1.2

- The trace line's left edge fades out again, as in 1.6: a short recording
  arrives from the window's past instead of starting at a hard edge.
- For replies through oMLX, Gauge now shows oMLX's own numbers. The landed
  figure is read from the closing `usage` chunk it already streams — the same
  tokens and tok/s its chat window prints — asked for with
  `stream_options: { include_usage: true }`, on oMLX origins only; llama.cpp
  and Splash keep their `timings` frames. The live rate moves on oMLX's own
  3 s window instead of the last 400 ms.
- While a prompt is being read, oMLX-hosted models now show its progress too:
  Gauge reads the same per-request rows oMLX's own dashboard shows (the
  active-models card on `/admin/api/stats`), and falls back to the pool's
  totals when those rows are absent. Measured on this Mac: a 17,672-token
  prompt read with live progress, and a reply that landed at the same 29.11
  tok/s oMLX reported.

## 3.1.1

- At rest the needle parks at zero and the arc goes dark, so an idle chat no
  longer looks busy. The last reply's speed stays as a small marker tick on the
  rim; the red best-step marker still wins when the two nearly coincide.
- The needle has a real spring: about 13% overshoot, settled in roughly half a
  second, integrated in fixed 1/240 s substeps so it feels the same at 60 and
  120 Hz. A landing lets it dip a few degrees past zero and bounce back; the
  power-on sweep overshoots the top and settles on the reading in about 1.1 s.
- The line under the dial reaches the left edge again when a short recording
  began inside the window: its measured zero is carried back to the start.

## 3.1.0

- A finer dial: quarter marks, a tapered needle, a glow behind the lit arc and,
  in the rail, a rim arc with the session's best step marked on it.
- At rest the needle sits on the last reply's average. While a prompt is read or
  a render runs, the needle and the big number both show how far along it is.
- New motion: a power-on sweep, a green crest when a reply lands, digits that
  drop into place, a smooth comet while tools run and a glowing head on the line.
- Nothing snaps: digits roll like a counter, colour eases between phases,
  ticks and the needle fade out with a short trail, rows and the receipt ease
  open and closed, and the rail's sections arrive in turn when first opened.
- Quieter chart grid and reference lines. The receipt no longer repeats the
  average, and captions are in sentence case.

## 3.0.1

- The line under the dial runs the whole width again when nothing was written in
  its window. After a short reply it had shrunk to a stub at the right edge.

## 3.0.0 · Instrument

- Work Status and the rail use a dial for live output, prompt reading, tools and
  render progress. A finished reply leaves its average speed and a receipt.
- The rail has a larger dial, separate chart labels and segmented step meters.
  Step inspection and chart range controls work with touch. Reduce Motion shows
  the same readings without the landing animation.
- Gauge is available in the phone workspace drawer and as a full-screen
  extension page. The full-screen page uses two columns on wider screens and
  opens Cost by default.
- Built with OpenChamber SDK 2.9.1. The extension ID, service permissions and
  saved readings are unchanged.

## 2.2.0

- **The live speed is the engine's own number, not an estimate.** While a local
  reply streams, Gauge's helper reads the engine's counters — Splash's decode
  batches in `/metrics`, or llama.cpp's `n_decoded` per slot in `/slots` — and
  the headline shows that rate. It is read only while exactly one request is
  decoding, so the number belongs to this reply and not to another chat sharing
  the engine. When the engine cannot be read, or more than one request is
  decoding, Gauge falls back to the character estimate as before.
- The helper finds the engine behind llama-swap through its `/running` list, so
  a provider pointed at llama-swap still gets the engine's own rate.

## 2.1.1

Ported from Token Meter v2.1.1, which fixes the live numbers Gauge shows.

- **Live speed no longer spikes.** The learned characters-per-token ratio stays
  uncapped across a tool call's input, so a large write call no longer poisons
  it; calibration is skipped when a tool's input never streamed, and a ratio
  above one is clamped unless the provider explicitly reported reasoning
  tokens. This was the 8–12× overshoot on `LIVE` t/s.
- **The last-step line shows what the turn generated** (output + reasoning),
  not its whole bill (input + cache + output), which overstated it.
- **Thinking is split out of output** when a provider such as Basalt
  (`qwen4-35b-a3b`) reports `reasoning: 0` but streams reasoning text. `Think`
  now shows it, and `Total out`, `Consumed` and cost stay conserved.
- A part that streamed before the collector opened mid-step is no longer
  counted twice when its `.ended` event arrives.

## 2.1.0

- The top line names what the chat is doing now, with its elapsed time: **Running
  shell · 12s** while a tool runs (the name comes from OpenCode's tool event),
  and **Compacting · 40s** from the start of a compaction to its end, including
  while the summary streams. Gauge reads these events from the same stream it
  already has; the approval and the manifest do not change.
- A step's speed has one rule. A local engine's step shows the engine's own
  tokens per second, and so does its row in the rail. A local step whose engine
  figure never arrives has no speed, not a number counted from the stream's
  clock. A cloud step is timed from its call's start to its end, less its tools,
  as the headline already did, so a burst of text no longer spikes its rate.
  While a local step is still writing, the headline keeps its estimate, marked
  as estimated, until the engine's figure arrives.
- The prompt reading counts only the uncached part: the bar starts at 0, and
  the time left is for that work. It was about 40% short when the cache was large.
- Memory Used is Activity Monitor's figure: installed memory less the free,
  speculative and file-backed pages. The app, wired and compressed sum read
  about 1.4 GiB under Activity Monitor and is no longer used.

## 2.0.1

Built on OpenChamber's 2.9.0 extension SDK, up from 2.8.2. Gauge's screens,
numbers and permissions are unchanged. The SDK adds calls that Gauge does not
use yet.

## 2.0.0

- Work Status shows live output and eight usage counters without a tap. When
  writing stops, the headline returns to zero; **Last step** shows the finished
  speed. Tap the headline for **Took**, **Model** and **Memory**.
- The new **Gauge** rail panel opens with the output graph, session totals and
  per-step history. Zoom the graphs, filter steps by subagent, or reopen a saved
  recording on its **ended** axis.
- Both views use Token Meter's output samples. Prompt processing gets its own
  progress bar and time marks; it never counts as generated output. An engine's
  measured speed stays with the step that produced it.
- **Billed** and **At list price** stay separate. The bundled price book covers
  967 models from 21 providers. Models without a published price are identified.
  The update uses the same extension ID, saved data folder and permissions as 1.6.

## 1.6.0

A clock that keeps its place, subagents in the total, and what the tokens cost
at list price.

- The clock row stays under the speed. Tap it to change the window: 30 seconds,
  5 minutes or an hour. After a reply it rests flat on the floor at zero. Open a
  chat that has been quiet for a while and it replays its last reply, ending
  where that reply ended.
- Gauge keeps an hour of speed history for each chat it watches, in
  `timelines.json` in its data folder: hashed session IDs, times and speed
  numbers only.
- A local engine's prompt reading is drawn on the clock as a flat grey plateau,
  not only as the progress bar. An engine that reports no reading keeps the bar.
- While subagents write, the headline is the total speed of the chat and every
  subagent below it. The Subagents line shows each one's speed, tokens and list
  value.
- Model shows what the chat cost, Billed, and what the same tokens cost at
  published list prices, At list price. A subscription bills nothing and still
  has a value. A model with no published price says so, and a step left out of
  the value is named.
- The list prices are a snapshot from models.dev (MIT License), taken at
  release. Gauge fetches nothing at runtime; `npm run sync-prices` renews it.
- Fixed: a second prompt in the same chat is recorded; a line that slides open
  no longer leaves the panel short until the next reading; totals are saved
  after a step that has no text.
- Changed: the subagent line is called Subagents, and the billed cost is called
  Billed.

## 1.5.1

Gauge fits in with the rest of Work Status again.

- No card of its own: Gauge is flat, like Session, Usage and Resources.
- The speed is a smaller figure that still leads; the unit and state match the
  panel's small text, and the opened lines use the panel's row size.
- The chart has a light flat fill, like the Resources chart, and the progress
  bar is a plain thin bar. The live tip and the banded rows are gone.

## 1.5.0

A more finished look. Behaviour is the same as 1.4.

- Gauge sits on its own softly lit card, mixed from your theme's colours, so
  it works in light and dark.
- The speed is a bold figure in the app's own type, with the decimal a step
  quieter. The fixed-width digits and their wide gaps are gone.
- The curve has a soft glow under it and a bright tip while words arrive.
- Prompt and render progress is a thicker, rounded bar.
- Opened lines sit on faint alternating bands.

## 1.4.0

Gauge reads like a small instrument while the reply runs.

- The speed stays on the left in fixed-width digits. The 30-second history is
  a fine, unfilled line with a mark every five seconds.
- Prompt progress and the speed curve share one strip. A tool pause keeps the
  last speed grey and the real history visible. Finishing folds the strip
  away beside `Last reply`, without closing a detail you opened.
- A writing chat takes priority over a separate ComfyUI render. Permissions,
  questions and notices keep their place. A fresh reading can interrupt a
  transition, and switching chats starts directly on the new reading.
- Reduce Motion now stops curve panning as well as number gliding. The chart
  updates on measured buckets. A resting section schedules no decorative frames.
- Touch targets stay at least 44 px even with OpenChamber’s smaller text.

## 1.3.0

Nothing snaps, and an update takes effect.

- One motion rule: whatever appears, leaves or changes eases instead of
  snapping, at one speed for everything new here.
  The number and the dot fade between live and grey; a headline state such as
  `running tool` fades in and fades out where it stood; the three lines slide
  open one after another and fold together; the progress bar and the amber
  memory line slide in; the memory and cache bars ease to a new reading. All of
  it plays once and none of it runs for a reader who asked for reduced motion.
- A press dims the line it lands on, so a finger gets an answer to a tap; under a
  mouse the arrow or the label being pointed at brightens.
- The curve's fill fades towards the floor instead of ending as a flat band.
- A service whose own file changes on disk leaves, and OpenChamber starts the
  new one. OpenChamber's updater already stopped the service before swapping the
  folder; a folder updated any other way kept the old service answering a new
  page until it was stopped by hand.
- `node scripts/against-engine-log.mjs` looks up every reply Gauge closed on a
  local engine's figure in Splash's log. On the Mac this was built on, all of
  them are `Done` lines there, to the decimal.
- Built on the 2.7.2 SDK.

## 1.2.0

Numbers you can trust, and a headline that keeps up.

- The headline is the speed of the step being written, one call to the model,
  not an average over the whole turn. An agent turn that ran for hours, or
  switched models partway, used to hold the number to the hours before.
- A local llama.cpp engine's step (Splash included) reads the engine's own
  figure from the reply's last frame: the same number Splash writes in its log.
  The OpenCode helper now keeps watching a local reply to its end for it; the
  bytes still pass through unchanged.
- Every other step is timed from the start of its call to its end, less tools.
  A provider that sends a step's text in one burst used to be divided by the
  burst: a 370-token Fable step read 624 tok/s, and reads 59 now.
- When a reply is over the headline keeps the speed it ended at, so nothing
  jumps; the reply's average is behind `Took`, as `Average`.
- The curve draws what the headline said, so it never spikes above it.
- A page that hears no pushed reading for 3 seconds (was 5) asks for one
  itself, which is what a phone over the relay may need.

## 1.1.0

A calmer section.

- At rest Gauge is one line: the speed and its state. A tap on it opens three
  lines, a second tap folds them away, and the section always starts folded.
  Nothing else moves it.
- The one line that shows itself on a folded section is Memory, under amber or
  red pressure.
- Each opened line says one thing: `Took 48s`, the model's name, `41.2 GB`. What
  most of the reply was, the cost, the quantization and the total memory moved
  behind their lines. `Took` replaces a second `Last reply` under the headline.
- The divider and the arrows on each line are gone. The progress bar for a
  prompt being read or a render shows under the headline only while one runs.
- The dot is steady while a reply is written; the curve and the number already
  move.
- The section starts at one line's height instead of reserving 200 px and then
  shrinking.
- On a phone, where OpenChamber 2.7.1 shows the section in its Status tab, the
  lines are 44 px tall for a finger. The Mac look is unchanged.
- Built on the 2.7.1 SDK.

## 1.0.1

- A reply of an hour or more reads in hours: `5h 41m`, not `341m`.
- Time a permission or a question sat open is timed as the person's. It was
  never counted as a wait, and a question's own open tool call counted it as
  tools running, so a reply that sat on a question read `mostly tools`. It is now
  outside the receipt, listed after it as `waiting on you`, and when it outweighs
  every slice the line says `mostly waiting on you` over the whole stretch.

## 1.0.0

- Gauge now runs on OpenChamber's own plumbing for extensions. The manifest says
  `provides: ["opencode"]`, and OpenChamber hands the service the address of its
  OpenCode plus a token that names this extension. The service no longer reads a
  desktop client token or a UI password out of OpenChamber's settings, no longer
  scans listening ports to guess where the app is, and sends nothing to an
  address the host did not name. Approving Gauge in **Settings → Extensions** is
  what lets it read your sessions.
- The readings are pushed. The service posts each watched chat's reading to the
  open pages — at most six chats per tick, the chats that have waited longest
  first, so a seventh section open on a seventh chat is served rather than left
  to polling — and it says in the watch whether this host takes what it posts. A
  page that is told no asks on every tick; a page that has heard a reading
  recently does not ask at all. The same numbers either way, and a host that
  will not take the posts is not a broken Gauge.
- The numbers Gauge keeps live in the data folder OpenChamber creates for this
  extension, which survives restarts and updates and is deleted with the
  extension, with room in the file for two servers on one workspace to each keep
  their own share of it instead of taking turns overwriting it. It used to write
  beside the service, inside the installed package: a 1.0 service finds such a
  file, reads it once and removes it, so an existing install keeps its last
  turns, its cache totals and its learned calibration — and a copy it did not
  read is left where it is rather than deleted unread.
- The prompt reading works with any llama.cpp engine, not only Splash. A provider
  named for `llama.cpp`, `llama-server`, `llama-swap` or Splash is asked for
  `return_progress` at once; any other provider on a loopback `/v1` is asked only
  after its own `GET /props` answers with llama.cpp's server properties. The
  probe runs behind the request and never waits for one, it uses no credential
  and never reads one, and LM Studio and Ollama are never asked.
- A stream that ends while a reply is in flight is settled by asking OpenCode
  which sessions it is really running (`GET /api/session/active`, one read per
  reconnect) instead of guessing from how long the gap was: a turn OpenCode still
  has keeps its measurement, and a turn it no longer has is recorded from what
  was measured before the cut, stamped at the moment the stream went down. So a
  three-second cut that swallows a reply's closing events no longer leaves the
  section saying "writing" on a chat that finished, and no longer folds the
  outage into the next reply's time.
- The Memory line is drawn only where a memory reading exists: off a Mac the line
  is not there at all, rather than a row of dashes — including on a page that has
  no chat of its own yet.
- A read that was not allowed says what is missing — `Allow Gauge to read your
  sessions in Settings → Extensions` — in its own words, apart from a service
  that cannot be reached.
- The wire carries less: the live reading is one number (`tps`), a finished turn
  keeps `activeMs` and its time split instead of that plus a wall span, and the
  event counter, the per-turn history route, the stored turn list and the unused
  reasoning-exclusion field are gone. A retry's cost is now unwound from the step
  that reported it.
- Removed: the borrowed-token authentication module, `/history`, and the fields
  nothing read any more.

## 0.5.0

- The section carries its own icon: the Work Status header draws a dial with
  its needle off idle. It used to fall back to OpenChamber's generic
  four-squares glyph, because the app has no built-in icon named `gauge`.
- A shorter idle section: while there is nothing to draw, the curve's band
  closes up instead of leaving a blank strip, and it opens again when a reply
  starts.
- The number says what it is: an idle headline is greyed *and* labelled
  `Last reply`, and the dot goes quiet when the chat has nothing to say.
- A watched chat with nothing to report says `no reply yet` once, in the
  headline, rather than a row of dashes.
- A turn longer than a minute reads as minutes: `2m 5s`, not `250s` — in the
  reply line, the receipt and the time left of a prompt read.
- The prompt reading is called `compacting` when the chat is rewriting its own
  history.
- A wording too long for the headline is read in full in the curve's spot,
  wrapped over its own lines, instead of being cut off beside the number: a
  notice such as an unapproved local service or an unreachable stream, and a
  state that does not fit beside the number.
- The `Last reply` label names only a number that really is the last reply's;
  a turn that is still running shows its own average.
- A too-long model name is what gives way: the line keeps its quantization and
  its cost, which the ellipsis used to eat.

## 0.4.0

- A shorter section: the headline, the curve and three lines (`Last reply`,
  `Model`, `Memory`). A tap on a line opens what is behind it, one line at a
  time, so everything is reachable on a phone, where there is no hover. This
  replaces the grid of always-drawn facts; the section now grows while a line
  is open.
- The reply's receipt: how long the last reply took and what most of that was
  (`48s · mostly writing`), with a bar behind the line that cuts the reply
  into reading, waiting, writing and tools. The reading slice needs a local
  Splash chat and an open Work Status panel while the prompt is read.
- What a cloud chat has cost, beside the model's name. It was already counted
  and never shown. A provider that reports no cost shows a dash.
- Prompt reading and renders are said in the headline instead of on a line of
  their own, and the divider under the curve fills as they progress. A chat's
  own state outranks a render.
- Motion, each once and none of it under reduced motion: the headline number
  glides to a new value, a line slides open, the reply bar fills in when a
  reply ends, and the curve dims out on the left.
- Clean-up: the page no longer starts in Chinese before the host answers or
  asks for a Windows font, labels are no longer in capitals, and the manifest
  reserves the height the section actually has.

## 0.3.0

- The model row now names the model the chat is on, not the one the local
  engine happens to hold. A cloud chat says `MiniMax-M3.1-Flash`; a local one
  says `Qwen3.8-Flash-Next-GSQ-RCO · IQ3_XXS`, with the quantization when the
  engine holds that very model. The local engine's own reading stays on the
  hover, so nothing is lost and nothing is misread.
- The chat's model is taken from the session the status page watches, with the
  model the steps actually ran as the fallback. Two names of one model are
  recognized without a table of provider names.

## 0.2.0

- A `Loaded model` fact: the model the local engine holds in memory, read from
  Splash's own status. It is not the model the chat picked — a route can be
  warm, idle or swapped. A server with no model loaded shows a dash, and a
  reading that grew old is labelled with its age. Nothing is started, stopped
  or loaded to read it.

## 0.1.0

- Initial Gauge Work Status section, built on Live TPS: running chat speed,
  a 30-second curve, first-token time, last-reply speed and cache-hit rates.
- Splash prompt progress through an OpenCode plugin, and a Mac memory and
  pressure reading. The plugin observes existing streaming requests; it does
  not start inference.
- ComfyUI job status and step progress where ComfyUI broadcasts it. Some
  clients receive their own progress privately, so Gauge may show a running
  job without its step count.
- A fixed set of facts, with a dash when a reading is unavailable. No floating
  panel or full page.
- The OpenChamber desktop token is sent only to a verified local server, not
  to an arbitrary address supplied by a page.

Live Splash prompt progress and a real ComfyUI render still need a desktop
check. See the README for installation, measurement details and attribution.
