# Gauge: a live "doing now" line for tool calls and compaction, and an accuracy audit

As-of date: 2026-12-05

Scope: read-only. No Gauge code edits, no commits, no restarts or config changes, no prompts to any local model. Reads: Gauge source, the SDK 2.9.0 docs in `node_modules`, the installed OpenChamber app bundle, the OpenCode binaries, OpenCode's SQLite database (opened `mode=ro`, `query_only`), Splash/llama-swap logs, Gauge's `state.json`, one `scripts/against-engine-log.mjs` run, and one web page.

## Questions

1. Cause: why Gauge shows nothing, or a frozen state, during tool calls and during compaction.
2. What OpenCode/OpenChamber give an extension during a running tool and during compaction. What is exposed, and what is not.
3. What Splash and llama-swap report while a request is prompt-processed and generated, and why compaction progress may not show.
4. Fix options for a one-line "doing now" display on Mac and phone, with a recommendation.
5. Accuracy audit of Gauge's writing speed, prefill speed and bar, token counts and memory, against Splash's log and OpenCode's own records.
6. Lead's note: the phone conflict. The skill says the phone loads no extensions; Gauge's notes say 2.7.1+ shows Work Status sections on the phone. Which holds today?

## Q1. Cause (sourced)

- **Tool state reaches the page with no name and no clock.** The page draws `copy.toolRunning` ("running tool") only when `status === 'tool'` (`shared/face.js:304`). While writing is off it forces the headline to 0 and marks it stale (`shared/face.js:279`, `:284`). The copy is in `shared/face-copy.js` (`toolRunning`).
- **The status comes from the collector.** `session.tool.called` sets `pendingTools += 1` and `status = 'tool'` (`service/src/collector.js:511-514`). `session.tool.success` and `session.tool.failed` decrement and hand back to `streaming` or `idle` (`:517-522`). `session.step.ended` sets `tool` only when `pendingTools > 0` (`:628`).
- **The snapshot has no tool name or start time.** `/state` is served by `meterState` (`service/main.ts:3447`, route at `:3513`), which returns the collector snapshot (`service/src/meter.js:580-640`) plus Gauge's readings. A grep for `toolName`, `toolSince`, `activeTool` and `toolStart` in `collector.js` and `meter.js` returns nothing. The service keeps `toolStartAt` and `toolSince` (`service/main.ts:703`, `:1745`, `:1776`, `:1801`) for the receipt, not for the page. `rateBody` (`main.ts:3271`, `:3578`) carries only `toolActive`, a boolean; the Work Status page does not poll it (`status/src/main.js:29` polls `/state`).
- **Result:** during a tool run the line reads "running tool" beside a headline stuck at 0, with no name and no elapsed time. Nothing moves, so it looks frozen.
- **Compaction is not subscribed.** Gauge's service asks OpenCode for a fixed list of event types (`service/main.ts:57-72`), sent as `types` on the stream (`:2963`). The list has no `session.compaction.*`. The collector's `LIVE_TYPES` (`service/src/collector.js:37-65`) also has none, and `wantsEvent` drops anything else (`:139-141`). `main.ts` `dispatchEvent` has no compaction branch. So Gauge's service and collector never learn that a compaction started, ended or failed.
- **The only compaction signal is the engine's prompt progress.** The page shows "compacting N%" only when `prompt.kind === 'compaction'` (`shared/face.js:297-300`). `prompt` comes from the helper's file for the chat (`service/gauge.ts:299-320`, `service/main.ts` via `gaugeWire` at `service/gauge.ts:716-722`). The helper records `compaction` requests (`bridge/opencode/index.js:20` `KINDS`, `:31-43` `eligible`).
- **That signal disappears when the summary starts.** The helper's observer treats the first output frame as the start of writing (`bridge/opencode/stream.js:14-20` `outputStarted`, `:83`) and removes the progress entry (`:52-55` `startWriting`). Once the summary streams, the prompt line is gone and nothing replaces it.
- **Net effect for compaction:** a blank or misleading line. Within the prompt-reading window, with a local engine and a page open, you see "compacting N%". Otherwise you see whatever the status says (`streaming` at 0 or `idle` with "Last step"), and a compaction never appears as its own state.
- **Open point:** whether compaction runs inside a `session.execution` (which decides whether the status reads `streaming` or `idle` during it) is not resolved. Either way the line does not say compaction.

## Q2. What the host gives (sourced; exposed versus not)

### Event names and schemas (OpenCode binaries)

- Homebrew OpenCode 2.4.2 (`/opt/homebrew/bin/opencode`). Schemas recovered from the binary:
  - `session.tool.input.started` carries `name` (tool name), with `assistantMessageID` and the call `id`.
  - `session.tool.called` carries `input`, `executed`, `native`, and the call `id`. No name.
  - `session.tool.progress` carries `metadata`.
  - `session.tool.success` / `session.tool.failed` carry `content`/`error`, `metadata`.
  - `session.compaction.started` carries `reason` (`auto` | `manual`) and `inputID`.
  - `session.compaction.delta` carries `text`.
  - `session.compaction.ended` carries `model`, `native`, `text`, `cost`, `tokens`.
  - `session.compaction.failed` carries `reason`, `error`, `inputID`, `cost`, `tokens`.
- **OpenChamber's bundled server** (`/Applications/OpenChamber.app/Contents/Resources/opencode-server/chunks/serve-ph37kr4p.mjs`, the one scanned) contains `session.compaction.started`, `session.compaction.ended` and `session.compaction.failed`, plus `session.tool.input.started`, `session.tool.called` and `session.shell.started`. Its reducers:
  - `started` appends a message of `type: "compaction"`, `status: "running"`, `reason`, `time.created`.
  - `ended` sets `status: "completed"` and copies `model` and `tokens`.
  - `failed` sets `status: "failed"` with `error`.
  - **No `session.compaction.delta` appears in the bundled chunk.** The summary is not streamed as events in the bundled build, so this differs from the 2.4.2 binary. Treat the delta event as absent in what OpenChamber runs.
- **Limit:** the running process is `OpenChamber Helper` (pid 84333, from `lsof`). I did not confirm that this process loads the same chunk. The chunk is the bundled server shipped in the app.

### What a running session looks like in OpenCode's database (read-only)

- `session_message` has 832 rows of `type = 'compaction'` (SQLite, `mode=ro`). A sample row: `reason` `auto` or `manual`, `status` `completed`, `model` (43-character chat-model id) with `providerID` `splash`, `tokens.input` 146,292 and `tokens.output` 3,517 (for the 02:41:58 compaction on 12-05), `time.created` only. The row has no completion time, so duration is not recorded there.
- `session_part` has tool parts with `name` (the most frequent in the last 400: `shell` 211, `execute` 79, `websearch` 31, `webfetch` 27, `read` 24). A running part has `state.status = "running"`. So the model's shell runs are tool parts named `shell`, which Gauge's `session.tool.*` handling does see.
- The `event` table is empty (0 rows), so durable event timing is not there.

### What the SDK 2.9.0 exposes to each extension point

- **Approved service with `provides: ["opencode"]`** (Gauge's service already has this). It reads OpenCode through `OPENCHAMBER_OPENCODE_URL`, read-only (`node_modules/@openchamber/sdk/GUEST_SERVICES.md:684-748`). Listed reads: `GET /api/session/active`, `/api/session/<id>`, `/api/session/<id>/message` (with tool calls), `/api/event` (SSE with `types`) (`:701-713`). The app's `isListedRead` checks method and path only, not event types (OpenChamber `app.asar`, `isListedRead`, offset 10904811). So an approved service may request compaction and tool types directly.
- **`sessionEvents`** (`GUEST_SERVICES.md:750-812`): only `turn-started`, `turn-finished`, `turn-failed`, `permission-asked`, `question-asked`, `session-created/archived/deleted`. No tool or compaction events. Identifiers only unless `transcript` is granted.
- **Work Status `statusSection.source`** (`API.md:297-312`): the host reads `GET /status` from the service every `interval` ms (1000 to 60000, default 2000), only while the section is shown and expanded. Rows can carry text, bars, chips or buttons. Not live below one second.
- **Work Status frame** (`API.md` `ready`/`onSession`): `session` gives `busy` (`API.md:101`) and `context` with `tokens` and `limit`, which is `null` "after a compaction until another reply" (`API.md:89`). So OpenChamber's own context meter already knows a compaction happened. Lifecycle is `started`/`completed`/`failure` only (`API.md:73`; `GUEST_SERVICES.md:149`).
- **Sidebar marks** (`GUEST_SERVICES.md:242-272`): an icon and tooltip on a session row, set by the service, lasting as long as the service process. Tooltip up to 200 characters; 60 changes a minute (openchamber-extensions skill, limits table).
- **`opencodePlugin`**: runs inside OpenCode with the user's access. Gauge's bridge uses `http.request` and `http.response` (`bridge/opencode/index.js:101`, `:111`). The 2.4.2 binary contains `http.request` and `http.response`, and no `tool.execute.before/after` string. So an OpenCode plugin can see when a model request starts (kind `compaction`, `primary`, `title`, `generate`), but I found no plugin hook for tool execution.

### Phone conflict (lead's question)

- The skill's phone line: `~/.config/openchamber/run/instances/83915-8605cbdc-1576-4582-9332-5c2687ec66d8/skills/openchamber-extensions/SKILL.md:328`: "VS Code and the phone load no extensions."
- SDK 2.9.0 `API.md:7`: on the phone, "Work Status sections, UI blocks, popovers, file editors, slash commands and background actions need no opt-in".
- SDK 2.9.0 `DOCUMENTATION.md` "On the phone" (around line 510): "Work Status sections (frames and host-drawn `source` sections, with their status controls) ... mount on the phone". Panels and pages need `panel.mobile` (`:516`).
- Gauge `CHANGELOG.md:152`: "On a phone, where OpenChamber 2.7.1 shows the section in its Status tab, the lines are 44 px tall."
- Verdict: the SDK docs and Gauge's changelog agree that Work Status sections show on the phone with no opt-in. The skill line is stale. Not confirmed on the device: `STATUS.md:27-28` lists the physical iPhone check as still pending.

## Q3. Local engine side (sourced)

- **Splash/llama-swap log** (`~/Library/Logs/llama-swap/stdout.log`, about 28 MB). Each request writes:
  - `Started · request N · input X · cached Y` at the start (for example line 73085, `02:41:59 Started · input 42,877 · cached 40,864`).
  - `TTFT of request N: T ms: own prefill P, claim wait W, decode D, other prefill O, rest R` when the first token arrives.
  - `Done` or `Cancelled · … · output · tools · TTFT · tok/s` at the end.
  - Other lines: `Memory: growth paused/available`, `Loading · <model>`, `Stopping · releasing engine resources`.
- **No progress lines while prefilling.** Unfiltered grep for request 1: `16:26:53 Started · request 1 · input 22,668 · cached 3,520`, then `16:27:16 TTFT of request 1: 22553.1 ms: own prefill 22523.8`. Between them there are only `Memory:` lines and other requests' lines.
- **Claim waits can dominate.** Request 88: `TTFT 34166.6 ms: own prefill 4086.84, claim wait 26860.4`. Request 87 at 16:31:34 is logged at 16:34:33 as `TTFT 200081 ms: own prefill 162167, claim wait 20811, decode 15424.5`.
- **Clock note.** Request 87 started at 16:31:34 and its TTFT line is at 16:34:33: 179 s apart, but the line reports 200 s. The log clock does not reconcile exactly.
- **llama.cpp progress (opened page):** `tools/server/README.md` (`return_progress`): "Include prompt processing progress in `stream` mode. The progress will be contained inside `prompt_progress` with 4 values: `total`, `cache`, `processed`, and `time_ms`. The overall progress is `processed/total`, while the actual timed progress is `(processed-cache)/(total-cache)`. The `time_ms` field contains the elapsed time in milliseconds since prompt processing started." Source: https://raw.githubusercontent.com/ggml-org/llama.cpp/master/tools/server/README.md (opened by webfetch, 2026-12-05).
- **Gauge's helper** adds `return_progress: true` to eligible streaming requests (`bridge/opencode/index.js:101-110`) and parses frames (`bridge/opencode/stream.js:5-12` `parseProgress`, `:84-87`). It stops watching when output starts (`stream.js:52-55`, `:83`).
- **Compaction reaches the engine as an ordinary request.** The DB row shows `providerID: "splash"` and the chat's own model (`session_message`, compaction row). So the helper's eligibility rules should apply. I have not seen a live compaction's progress frames, so that remains unverified.
- **Why compaction progress may not show:** (a) the reading is shown only while the page polls and only before output starts, and the summary begins streaming soon after prefill; (b) no status change tells the page that a compaction is running; (c) a long prefill can wait for another request's claim (request 88), and whether `time_ms` includes that wait is not known from the log; (d) `summary` is empty at start in the bundled server, so the page has no text to count.

## Q4. Fix options (see answer.md for the ranking)

- **A. Gauge's own service and collector.** Add `session.compaction.started/ended/failed` and `session.tool.input.started` (for `name`) to `EVENT_TYPES` (`main.ts:57-72`) and `LIVE_TYPES` (`collector.js:37-65`). Keep `{kind, name, since}` per chat from event timestamps. Send it in the snapshot and draw it in `shared/face.js` (`:297-304`). Uses the `opencode` grant Gauge already has; the manifest does not change, and the docs do not say a new event name asks again (only `sessionEvents` lists do).
- **B. A host-drawn `statusSection.source` line.** Polled at 1–60 s (`API.md:297-312`), so no sub-second timer; the service still has to read events or messages. A plain line only; it does not match Gauge's look.
- **C. An `opencodePlugin` hook.** Sees `http.request` start for each request, including `kind: "compaction"` (`bridge/opencode/index.js:101`). Gives exact compaction start, not tools, and runs inside OpenCode.

## Q5. Accuracy audit (computed and sourced)

### Engine figure check (ran `node scripts/against-engine-log.mjs`, read-only)

Output tail: "8 of 8 engine figures are in the log." Examples:
- `12-05 16:25:23 …LsSphW3Y Gauge 89.7 tok/s log 89.7 at 16:25:21`
- `12-05 16:09:28 …SHM1ES65 Gauge 50.2 tok/s log 50.2 at 16:09:28`
- `12-05 16:21:17 (16:22:12 reply) Gauge 50.9 tok/s log 50.9 at 16:21:17`

### Writing speed

- Engine figure: matches Splash to 0.1 tok/s in all 8 checked (table above).
- Token-derived last step (`source: "tokens"`): computed in `service/src/collector.js:575-630` as output tokens over `streamedAt − firstOutputAt`.
  - Reply ending 16:30:43 (`ses_db7b2a16…`): Gauge last step 81.98 tok/s. Splash `Done` lines in 16:28–16:31 show 33.1–54.7 tok/s (requests 79–85). The mapping from reply to request is not exact, so this is a flagged gap, not a confirmed error.
  - Reply ending 16:34:11 (`ses_db7a9937…`): Gauge last step 254.8 tok/s, turn 153. Splash `Done` lines in 16:28–16:35 show nothing near that rate (highest 54.7).
  - OpenCode's own step timestamps in the DB are degenerate for these steps: `firstToken` 16:30:36.445 and `streamed` 16:30:36.451 (6 ms apart), and 16:30:40.654 and 16:30:40.662. A step's rate from those timestamps is not meaningful (computed: 168,833 and 64,250 tok/s).
- Live speed (`charsPerSecond`, `live.tps`): an estimate from streamed characters (`collector.js:654-656`, README "How it measures"). No reference to check against.

### Prefill speed and bar

- Bar: `share = processed/total` (`shared/face.js:299`). llama.cpp says this is overall progress including cache. The timed fraction is `(processed−cache)/(total−cache)`. Example from the log, request 1: input 22,668, cached 3,520. The overall bar starts at 15.5% before any uncached token is read (computed: 3,520 / 22,668).
- Time left: `(total−processed) × timeMs / processed` (`shared/face.js:302`). The rate base includes cache, so it understates the time left. Worked example with the same request: at `processed = 9,000` and `time = 5,000 ms`, Gauge's estimate is 7,593 ms. The timed rate is (9,000−3,520)/5,000 = 1.096 tokens/ms, so the remaining 13,668 tokens take 12,470 ms. Gauge's estimate is about 39% short. This is my arithmetic from the llama.cpp formula, not a live capture.
- Clock marks (`service/main.ts:1531-1556`, `recordPrefillEntry`): use the delta of `processed` over `timeMs`, so cache does not enter the rate. This part is correct in principle.
- Splash's own prefill rate for request 1: (22,668 − 3,520) / 22.52 s = 850 tok/s (computed). Not compared with Gauge's live reading because the progress frames are gone.

### Token counts (exact)

- Step at 16:25:11 to 16:25:21, OpenCode `session_message`: input 11,763, `cache.read` 46,016, output 145, reasoning 293.
- Splash request 9: `input 57,779 · cached 46,016 · output 438 · 89.7 tok/s`.
- 57,779 − 46,016 = 11,763 (input = uncached). 145 + 293 = 438 (Splash output = output + reasoning). Exact.
- Reply ending 16:25:23 (`ses_db7b1719…`): Gauge `cache.hit` 271,776, `cache.miss` 49,130, `cache.output` 1,551 (`state.json`). The sum of the 9 OpenCode assistant steps: `cache.read` 271,776, input 49,130, output 1,551 (text only; reasoning separate). Exact.
- Splash's `deduplicated N` field has no counterpart in OpenCode's counts; its meaning is not documented here. Counts reconcile without it.

### Memory (GB)

- Gauge formula (`service/gauge.ts:38-52`, `parseVmStat`): `(max(0, anonymous − purgeable) + wired + compressor) × page size`.
- Same-moment reading (`vm_stat` + `top`): anonymous 3.93 GiB, purgeable 0.01, wired 33.23, compressor 7.29. Gauge = 44.45 GiB.
- `top -l 1` at the same time: `PhysMem: 47G used (33G wired, 7463M compressor), 180M unused`.
- Recomputed: wired 33.23 + compressor 7.29 + active (217,975 pages) and inactive (210,120 pages), 6.53 GiB → 47.05 GiB, which matches top's 47G. So top counts file-backed active and inactive pages (about 2.6 GiB more than Gauge's app memory).
- README says Gauge matches Activity Monitor's "Memory Used" (app + wired + compressed). I did not look at Activity Monitor's on-screen number, so that match is unverified here.

### Cloud chats

- Token counts come from OpenCode's usage record, the same source used for local chats. I did not check cloud figures against any provider invoice.
- Cloud speeds use the stream-timing path with the same weakness as the `tokens` source above. Not audited further.

## Computations (recomputed, for the report)

- Gauge state, reply `ses_db7b1719…`, `cache.hit` sum: 8,800 + 22,560 + 29,376 + 30,784 + 31,616 + 32,320 + 33,760 + 36,544 + 46,016 = 271,776 (equals Gauge's `cache.hit`).
- Miss sum: 13,786 + 6,832 + 1,419 + 848 + 710 + 1,452 + 2,814 + 9,506 + 11,763 = 49,130 (equals Gauge's `cache.miss`).
- Output sum: 131 + 201 + 207 + 85 + 362 + 233 + 150 + 37 + 145 = 1,551 (equals Gauge's `cache.output`).
- Memory: (3.92 + 33.23 + 7.29) = 44.44 GiB; with 6.53 GiB active+inactive: 47.05 GiB.

## Runs and checks (read-only)

- `node scripts/against-engine-log.mjs` (exit 0): 8 of 8 engine figures in the log.
- `python3 -I` readers on `/opt/homebrew/bin/opencode`, `app.asar`, `serve-ph37kr4p.mjs` and the Splash log (no writes).
- `sqlite3` with `file:…?mode=ro` and `PRAGMA query_only=1` on `opencode.db` (reads only).
- `ps`, `lsof` (read), `vm_stat`, `top -l 1`, `grep` on logs and source.
- One `webfetch` of the llama.cpp server README (for `return_progress`).
- Two of my own background greps over the 240 MB OpenCode binary were stopped (exit 143). No other process was started or stopped.
- Did not send prompts to any local model, did not restart Splash, llama-swap, OpenChamber or the Gauge service, did not edit Gauge code, did not commit. Did not read `~/.config/opencode/...config.yaml` (it holds the llama-swap API key) and did not read any token.

## Unresolved (what would settle each)

- Does compaction run inside a `session.execution`? Settled by one manual compaction on a local chat while watching events. Needs Michael to run it; not run by me (it is a local model call).
- Do compaction and tool events reach Gauge's service once added to the filter, and does `time_ms` in llama.cpp frames include claim waits? Needs a live reply with a tool and a compaction.
- Settled in the bundled chunk (`serve-ph37kr4p.mjs`): `session.tool.input.started` appends a tool part with `name: K.data.name`, `state.status: "streaming"`; `session.tool.called` sets `executed`, `native`, `time.ran` and `state.status: "running"` on that part. The running process is not confirmed to load this chunk.
- Gauge's on-screen memory against Activity Monitor: not checked.
- The phone: the SDK says sections mount; the device was not checked.
- Cloud token and speed figures: not checked against provider data.

## Challenge pass

Run after answer.md was written, against the passages themselves (re-read in this run), not my notes.

### Challenges to the main conclusion

1. **Strongest case against "Gauge shows nothing during tools".** The page does show "running tool" (`shared/face.js:304`). The honest wording is: it shows an unnamed state beside a headline frozen at 0, which reads as nothing. Qualified in answer.md, where it says "looks frozen".
2. **A second cause for "sometimes blank" that is not state logic.** The page polls only while visible (`status/src/main.js:23-30`: `poll` returns when `document.hidden`), and a dropped live connection replaces the words with a connection notice (`shared/face.js:277`, `:295`). Neither was measured. These could explain some blank periods on phone or after a reconnect. **Unresolved:** how often the stream drops. Answer.md does not claim these are the main cause; it should be read with them as a possible contributor.
3. **Assumption that could flip the compaction finding.** If OpenCode ignored the `types` filter, compaction events would still be dropped by the collector's `LIVE_TYPES` (`service/src/collector.js:37-65`, `:139-141`). Either way nothing is shown. Supported.
4. **Assumption on the compaction status.** Whether compaction runs inside an execution changes the status (`streaming` at 0, or `idle`), not the conclusion. Answer.md says so. Unresolved, as stated.

### Claim-by-claim (passage → result)

| Claim in answer.md | Passage and source (re-read) | Result |
|---|---|---|
| Page draws "running tool" only for status `tool` | `shared/face.js:304` `else if (status === 'tool') words = copy.toolRunning;` | Supported |
| Headline forced to 0 when not writing; stale | `shared/face.js:279` `target = writing ? Math.max(0, data.live.tps) : 0`; `:284` `digits.classList.toggle('stale', !writing || !(target > 0))` | Supported |
| `tool.called` sets `tool`; success and failure hand back | `service/src/collector.js:511-522` (read): `pendingTools += 1; status = 'tool'`; success/failed decrement and set `streaming` or `idle` | Supported |
| `step.ended` sets `tool` only with pending tools | `service/src/collector.js:628` `collector.status = collector.pendingTools > 0 ? 'tool' : 'idle';` (grep) | Supported |
| Page reads `/state`; snapshot has no tool name or start | `status/src/main.js:29` `path: '/state'`; `service/main.ts:3513` route, `:3447` `meterState`; grep for `toolName`, `toolSince` in `collector.js` and `meter.js` returns nothing | Supported (negative search limited to those two files plus the page; `main.ts` holds `toolStartAt` only for the receipt) |
| `rateBody` carries only `toolActive` (boolean) | `service/main.ts:3271`, `:3578` (rateBody) includes `toolActive: toolActive()` (read earlier); the page reads `/state`, not `rateBody` | Supported |
| Compaction events not in service filter | `service/main.ts:57-72` (read): no `session.compaction.*`; `:2963` sends `types` | Supported |
| Compaction events not in collector | `service/src/collector.js:37-65` (LIVE_TYPES, read), `:139-141` `wantsEvent` | Supported |
| Only compaction clue is prompt progress; page words | `shared/face.js:297-300` (grep lines 298, 300) | Supported |
| Helper removes reading when output starts | `bridge/opencode/stream.js:14-20` `outputStarted`, `:52-55` `startWriting` removes the entry, `:83` calls it (read) | Supported |
| Helper eligible for compaction kind | `bridge/opencode/index.js:20` `KINDS` includes `compaction`; `:31-43` `eligible` (read) | Supported for Gauge's rule; the kind value in OpenCode's hook payload is not checked (qualified) |
| `return_progress` added to streaming requests | `bridge/opencode/index.js:101-110` (read) | Supported |
| `context` null after compaction | `API.md:89` (read): "It is `null` before a measured reply or after a compaction until another reply." | Supported |
| `session` snapshot carries `busy` only | `API.md:101` (read) | Supported |
| Lifecycle `started`/`completed`/`failure` | `API.md:73`; `GUEST_SERVICES.md:149` (read) | Supported |
| Read grant covers listed reads; check is method and path | `GUEST_SERVICES.md:684-713` (read); OpenChamber `app.asar`, `isListedRead`: `method === "GET"` and `READS` regex on the path before `?` | Supported |
| `sessionEvents` has no tool or compaction events | `GUEST_SERVICES.md:750-812` (read): eight types, none tool or compaction | Supported |
| `statusSection.source` polls 1–60 s, default 2 s, only while shown | `API.md:297-312` (read) | Supported |
| Marks: text 200 characters, 60 changes a minute | Skill table (`openchamber-extensions`, Limits): `setMark` 200 marks held, 60 changes a minute; text up to 200 characters. `GUEST_SERVICES.md:242-272` for marks in general | Supported (the rate comes from the skill table, not the SDK text read) |
| Splash lines: Started, TTFT, Done; no prefill progress | `~/Library/Logs/llama-swap/stdout.log` (unfiltered grep, 16:26:53–16:27:16) | Supported |
| Request 88 claim wait 26,860 ms of 34,167 ms | Same log, `16:32:08 TTFT of request 88: 34166.6 ms: own prefill 4086.84, claim wait 26860.4` | Supported |
| Request 87 clock: 179 s vs 200 s | `16:31:34 Started · request 87` and `16:34:33 TTFT of request 87: 200081 ms` | Supported (arithmetic) |
| llama.cpp: overall `processed/total`; timed `(processed−cache)/(total−cache)` | llama.cpp README (webfetch, opened 2026-12-05), line 614 | Supported |
| Splash implements llama.cpp's progress meaning | Not checked. Splash's own docs were not read. Gauge's README says Splash sits in front of llama.cpp's server semantics | **Qualified**: the ETA finding holds only if Splash's frames follow llama.cpp's documented meaning |
| Engine speed matches Splash in 8 of 8 | `node scripts/against-engine-log.mjs` output ("8 of 8 engine figures are in the log") | Supported |
| Reply 16:30:43: last step 81.98 tok/s vs Splash 33–55 | `state.json` (`ses_db7b2a16…`, `lastStep.tps` 81.98, source `tokens`); Splash `Done` lines 16:29:10–16:31:04 (33.1, 38.7, 34.8, 42.9, 44.8, 45.4, 54.7, 44.3) | **Qualified**: the mapping from reply to request is not exact |
| Reply 16:34:11: 254.8 tok/s, Splash nothing above 54.7 in 16:28–16:35 | `state.json` (`ses_db7a9937…`, `lastStep.tps` 254.8); Splash `Done` lines in that window (max 54.7 at 16:30:32) | **Qualified**, same reason |
| OpenCode step timestamps 6–12 ms apart | DB `session_message` rows: 16:30:36.445 / .451, 16:30:40.654 / .662, 16:30:43.812 / .824 | Supported |
| Token counts exact: 11,763 / 145+293 | DB row 16:25:11 (`in 11763`, `cacheR 46016`, `out 145`, `reas 293`) and Splash `request 9` (`input 57,779 · cached 46,016 · output 438`) | Supported |
| Second step check: 6,832 | DB row 16:24:17 (`in 6832`, `cacheR 22560`, `out 201`, `reas 310`); Splash `request 2 input 29,392 · cached 22,560 · output 511` | Supported (two steps checked, not all) |
| Reply cache totals 271,776 / 49,130 / 1,551 | Sums recomputed (see Computations); `state.json` `cache.hit`, `cache.miss`, `cache.output` | Supported (exact) |
| Memory: Gauge 44.45 GiB; top 47 G = adds active+inactive | `service/gauge.ts:38-52` (read); `vm_stat` and `top -l 1` (same run): 3.93, 33.23, 7.29 GiB; active+inactive 6.53 GiB | Supported (arithmetic); "matches Activity Monitor" **unverified** and marked as such |
| Prefill bar starts at the cache share (15.5%) | `shared/face.js:299` (read); request 1 `input 22,668 · cached 3,520` (log) | Supported (computed) |
| Prefill ETA understated about 39% | `shared/face.js:302` (read); worked example recomputed (7,593 vs 12,470 ms) | Supported (computed, on a hypothetical frame) |
| Splash's own prefill 850 tok/s | Log `own prefill 22523.8 ms`, input 22,668 minus cached 3,520 = 19,148 tokens; 19,148 / 22.52 s = 850 | Supported (computed) |
| Gauge engine figure claimed by the step | `service/gauge.ts:237-285` (`readEngineEntries`, `engineFigures`) (read) | Supported |
| Option A: five new names in two lists | `service/main.ts:57-72` and `service/src/collector.js:37-65` | Supported (count is from the list shape) |
| Option A: `time.ran` gives the run start | Bundled chunk `serve-ph37kr4p.mjs`: `session.tool.called` sets `time.ran` (read) | Supported for the bundled chunk; the running process is not confirmed to load it |
| Phone: Work Status sections mount, no opt-in | `API.md:7` (read); `DOCUMENTATION.md:510-516` "On the phone" (read at 516); `CHANGELOG.md:152` (read) | Supported by the SDK docs and Gauge's changelog; **not checked on a device** (`STATUS.md:27-28` pending) |
| Skill says the phone loads no extensions | `SKILL.md:328` (grep) | Supported |

### Like-for-like checks

- Splash's `Done` tok/s is read here as output over decode time, because its `TTFT` line separates prefill from decode. Splash's own definition was not read. Gauge's engine figure is the engine's `predicted_per_second` (`bridge/opencode/stream.js:28-35`). The two match in 8 of 8 checks, so the definitions agree in practice. Gauge's token-derived rate uses OpenCode's stream timestamps instead, which is a different measure. The answer keeps them apart.
- Splash's `input` includes cached tokens; OpenCode's `input` does not. The answer compares `input − cached` with OpenCode's `input` (two steps checked, exact).
- top's "used" and Gauge's memory are different sums (active and inactive file pages). The answer does not call either wrong.
- "Best" or "only" claims: Option A is the only option that is **live** for both tools and compaction. Option B is not live (1–60 s). Option C covers compaction start only. The answer's wording is "only option live for both", which holds.

### Cloud chats

Not audited beyond the note in answer.md. No cloud figure was compared with a provider invoice. Stated as not checked.

### Unresolved (and the evidence that would settle each)

- Compaction inside an execution: one manual compaction on a local chat, with the events and the compaction message watched. This is a local model call, so Michael must run it or approve it.
- Whether progress frames exist for compaction requests, and whether `time_ms` includes claim wait: a live capture during a compaction or a long prefill.
- Whether the running OpenCode process loads the bundled chunk: check the process's loaded modules, or compare a live `GET /api/session/<id>/message` shape with the chunk.
- Gauge's on-screen memory against Activity Monitor: read Activity Monitor's "Memory Used" on the Mac, or ask Michael.
- Phone display: Michael's iPhone check (`STATUS.md:27-28`).
- Cloud figures: provider usage data.

### Final checks

- `research.py check`: every link in evidence.md opened (one page: the llama.cpp README).
- Every number in answer.md has a line above with a source or a "computed" tag.
- No Gauge code edited, nothing committed, no restarts, no prompts to local models, no secrets read (the llama-swap config file was not opened).

<!-- sources:auto:start -->
## Sources this run used (automatic)

From this chat's tool calls: 0 searches, 1 pages opened, 0 could not be opened, 0 blocked by policy. Opening a page does not show it supports a claim.

### Pages opened
- [LLaMA.cpp HTTP Server](https://raw.githubusercontent.com/ggml-org/llama.cpp/master/tools/server/README.md), webfetch, 2026-12-05

<!-- sources:auto:end -->
