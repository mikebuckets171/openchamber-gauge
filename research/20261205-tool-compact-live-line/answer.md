# Why Gauge goes quiet during tools and compaction, and what to build

As-of date: 2026-12-05

## Answer first

- **Tools:** Gauge knows a tool is running, but not which one or for how long. The page shows "running tool" next to a headline stuck at 0, so it looks frozen. The data needed is already on the wire: the tool name arrives on `session.tool.input.started`, but Gauge's service keeps no name and no start time for the page (`shared/face.js:304`, `service/src/collector.js:511-514`).
- **Compaction:** Gauge never hears about it. Its service asks OpenCode for a fixed list of event types, and the list has no `session.compaction.*` event (`service/main.ts:57-72`, `service/src/collector.js:37-65`). The only compaction clue is the engine's prompt-progress, and that disappears as soon as the summary starts streaming (`bridge/opencode/stream.js:52-55`, `:83`).
- **What the host gives:** the events exist. OpenChamber's bundled OpenCode server handles `session.compaction.started`, `.ended` and `.failed`, and records a `compaction` message with status `running` that a read-only service can fetch. Gauge's service already holds the grant to read all of it. It simply filters those events out.
- **Recommended fix (option A):** have Gauge's service and collector take the tool-name and compaction events, keep one "what and since" record per chat using the event times, and draw one line in the existing Work Status strip, for example "Running shell · 12s" or "Compacting · 40s". The same line shows on Mac and, per the SDK docs, on the phone (not yet checked on the device).
- **Accuracy:** token counts are exact; engine speed matches Splash in 8 of 8 checks. Three things are off: token-derived step speeds can be far too high, the prefill time-left understates when the prompt cache is large, and the memory figure uses a different definition from macOS's `top` "used".

## 1. Cause (Q1)

- **Tool runs.** The page draws "running tool" only when the status is `tool` (`shared/face.js:304`). That status is set on `session.tool.called` and cleared on success or failure (`service/src/collector.js:511-522`). While the status is `tool`, writing is off, so the headline is forced to 0 and marked stale (`shared/face.js:279`, `:284`). The line has no tool name and no elapsed time, so nothing moves.
- **The page gets no tool detail.** The page reads `/state`, which returns the collector snapshot plus Gauge's readings (`service/main.ts:3513`, `service/src/meter.js:580-640`). That snapshot has no tool name or start time. The service keeps a tool start time for the receipt only (`service/main.ts:1745`, `:1801`).
- **Compaction is invisible.** The page has a compaction branch (`shared/face.js:297-300`), but it only fires on the engine's prompt-progress for the chat. Gauge's service never subscribes to the compaction events (`service/main.ts:57-72`), and its collector drops them (`service/src/collector.js:139-141`).
- **The engine-progress path is narrow.** "Compacting N%" appears only while the summary's prompt is being read, and only if the request goes to a local engine that returns progress frames. The helper removes the reading when output starts (`bridge/opencode/stream.js:83`, `:52-55`). After that the line shows whatever the status says, typically "0 now" or "Last step", never a compaction.
- **Open:** whether compaction runs inside a session execution (which decides `streaming` versus `idle` during it). The conclusion holds either way, because nothing says "compacting".

## 2. What the host gives (Q2)

| Signal | During a tool run | During compaction | Gauge's service today | The Work Status page today |
|---|---|---|---|---|
| OpenCode event stream (`/api/event`, read-only grant) | `session.tool.input.started` (tool `name`, call id), `session.tool.called` (input), `session.tool.success` / `.failed`, `session.shell.*` | `session.compaction.started` (`reason`: auto or manual), `.ended` (model, tokens, cost), `.failed` (error). No `.delta` in the bundled server | Subscribes to tool and shell events, but not compaction (`service/main.ts:57-72`) | Not exposed |
| Messages read (`GET /api/session/<id>/message`, listed read) | Tool parts with `state.status` `running` (seen in the database) | A `compaction` message with `status` `running`, then `completed` or `failed` (bundled server reducers) | Not read | Not exposed |
| Page `ready` / `onSession` | `session.busy` only (`API.md:101`) | `context` becomes `null` after a compaction until the next reply (`API.md:89`) | n/a | Busy flag and context only |
| `sessionEvents` | Not sent | Not sent | n/a | Only turn, permission and question events (`GUEST_SERVICES.md:750-812`) |
| `statusSection.source` | n/a | n/a | Could be polled by the host every 1–60 s, not live (`API.md:297-312`) | n/a |
| Sidebar `marks` | n/a | n/a | Icon and tooltip, up to 200 characters, 60 changes a minute | n/a |
| `opencodePlugin` | No tool hook found in the 2.4.2 binary | `http.request` runs when each request starts; Gauge's bridge reads its `kind` and expects `compaction` (`bridge/opencode/index.js:20`, `:101`). The hook's `kind` value is not checked here | Gauge's bridge already runs here | n/a |

What is exposed and what is not: the **event names and schemas** are exposed to an approved service with the `opencode` grant, and the app checks only the method and path, not the event types (OpenChamber `app.asar`, `isListedRead`). The **page** gets busy and context only. **Session events** to extensions are limited to turn, permission and question events. **Tool progress** (`session.tool.progress`) is not subscribed to by Gauge.

## 3. The engine side (Q3)

- Splash logs three lines per request: `Started` (input and cached counts), `TTFT of request N` at the first token (with the engine's own prefill time, claim wait and decode time), and `Done` or `Cancelled` (output, tok/s). Nothing is logged during prefill.
- Example: request 1 started at 16:26:53 and its first token came at 16:27:16 (22.5 s own prefill). The log has no line for that request in between.
- Request 88 shows why prefill can look slow: `TTFT 34166.6 ms: own prefill 4086.84, claim wait 26860.4`. Two chats share the engine, and a request can wait for the other's claim before its prefill starts.
- llama.cpp's `return_progress` frames are the only live progress. Per its documentation, the overall progress is `processed/total`, and the timed progress is `(processed−cache)/(total−cache)`, with `time_ms` counted from the start of prompt processing (llama.cpp server README, opened 2026-12-05).
- Why compaction progress may not show: the reading is removed when the summary starts, nothing tells the page a compaction is running, and a claim wait may sit inside the timer. I have not seen a live compaction's frames, so this part is unverified.

## 4. Fix options for the one-line display (Q4)

| Option | What it shows: tool run | What it shows: compaction | Phone | Feasibility | Risks |
|---|---|---|---|---|---|
| **A. Gauge's own service and collector (recommended)** | "Running shell · 12s", since the event's time; the name comes from `session.tool.input.started` | "Compacting · 40s", from `session.compaction.started`; "Compacting 42% · 1 m left" while the prompt reads; "Compacted · 146k in · 3.5k out" from `ended` | Same line in the same section | Moderate: add 5 names to `EVENT_TYPES` (`service/main.ts:57-72`) and `LIVE_TYPES` (`service/src/collector.js:37-65`), a per-chat record, one branch in `shared/face.js:297-304`. The `opencode` grant covers these reads; no manifest change | Event names must exist in the running OpenCode (checked in the bundled chunk); a missed end event needs the same settle logic as today (`settleAfterCut`, `service/main.ts:2926`); the timer must use event times, not page arrival |
| B. Host-drawn `statusSection.source` line | Text row, refreshed every 1–60 s | Same, at the same rate | Yes (host-drawn) | Easy, but a second poller and a plain look | Not live; loses Gauge's clock and bar |
| C. `opencodePlugin` hook on requests | Nothing (no tool hook) | Exact compaction start from `http.request` `kind` | Via the same section | Moderate; runs inside OpenCode | Partial: no tools, no end event, and an extra process inside OpenCode |

Recommendation: **A**. It is the only option that covers both tools and compaction live, it should need no new approval (the manifest does not change; the docs say only a changed `sessionEvents` list asks again, so confirm on the first update), and it draws on the strip Gauge already shows on Mac and phone. The first test is a real local reply with a shell tool and a manual compaction, watched in Gauge's service log. Running a compaction is a local prompt, so that test needs Michael's go-ahead.

## 5. Accuracy (Q5)

| Number | How Gauge computes it | Reference | Result | Gap and cause | Fix (recommended) |
|---|---|---|---|---|---|
| **Engine speed** (Last step/Last reply on a local engine) | Splash's own `timings`, claimed by the step (`service/gauge.ts:237-285`) | Splash `Done` line | **8 of 8 match** to 0.1 tok/s (`against-engine-log.mjs`) | None found | Keep |
| **Token-derived step speed** (no engine figure) | Output tokens over `streamedAt − firstOutputAt` (`service/src/collector.js:575-630`) | Splash `Done` lines in the same minute | Reply ending 16:30:43 shows 81.98 tok/s; Splash shows 33–55 tok/s in that minute. Reply ending 16:34:11 shows 254.8 tok/s; Splash shows nothing above 54.7 in 16:28–16:35. OpenCode's own step timestamps for these steps are 6–12 ms apart, so the stream end is unreliable | Gap is real; the exact reply-to-request match is not, so this is flagged, not proven | Prefer the engine figure for local steps; label or hide token-derived rates for local steps |
| **Live speed** (`live.tps`) | Characters over three seconds times a learned ratio (`service/src/collector.js:654-656`) | None on the live window | Unchecked estimate | Heuristic | Keep labelled "estimated" |
| **Prefill bar** | `processed/total` (`shared/face.js:299`) | llama.cpp timed fraction `(processed−cache)/(total−cache)` | Starts at the cache share: 15.5% for request 1 (3,520 of 22,668, computed) before any new token is read | Counts cache in the bar | Show the timed fraction, or both |
| **Prefill time left** | `(total−processed)·time/processed` (`shared/face.js:302`) | Recomputed from the same llama.cpp formula | Worked example: Gauge says 7,593 ms, the timed rate gives 12,470 ms, so Gauge is about 39% short | Rate base includes cache | Use `(processed−cache)/time` for the rate |
| **Prefill rate on the clock** | Delta of `processed` over `timeMs` (`service/main.ts:1531-1556`) | Splash's own prefill: (22,668−3,520)/22.52 s = 850 tok/s (computed) | Method is sound; no live capture to compare | Claim wait may be inside `time_ms` (request 88) | Verify on a live reply |
| **Input tokens** (fresh) | OpenCode step `tokens.input` (uncached) | Splash `input − cached` | **Exact**: 57,779 − 46,016 = 11,763 | None | Keep |
| **Output tokens** | OpenCode `output` + `reasoning` | Splash `output` | **Exact**: 145 + 293 = 438 | None | Keep |
| **Cache hit, miss and output totals** | Gauge `cache` totals (`state.json`) | Sum of OpenCode steps | **Exact** for reply `ses_db7b1719…`: 271,776 / 49,130 / 1,551 | None | Keep |
| **Memory (GB)** | `(anonymous − purgeable) + wired + compressor` (`service/gauge.ts:38-52`) | `top`: "PhysMem 47G used" | Gauge 44.45 GiB = app 3.92 + wired 33.23 + compressor 7.29. top 47.05 GiB = wired + compressor + active and inactive pages (6.53 GiB), so top counts file-backed pages that Gauge leaves out | Definition, not error | Confirm against Activity Monitor on screen (not done here) |

Cloud chats: token counts come from the same OpenCode usage record and were not checked against a provider invoice. Cloud speeds use the stream-timing path that failed above. Not audited further.

## 6. The phone (lead's conflict)

The skill says "VS Code and the phone load no extensions." The SDK 2.9.0 docs say otherwise: Work Status sections show on the phone with no opt-in (`API.md:7`; `DOCUMENTATION.md`, "On the phone"). Gauge's `CHANGELOG.md:152` describes the section in OpenChamber 2.7.1's phone Status tab. **The skill line is stale.** I did not check the physical iPhone; `STATUS.md:27-28` lists that check as still pending.

## Limits

- I checked compaction and tool event handling in OpenChamber's bundled server chunk and in the 2.4.2 binary. In the bundled chunk, `session.tool.input.started` carries the tool `name`, and `session.tool.called` sets the part to `running` with a run-start time (`time.ran`). I did not confirm that the running process loads that chunk.
- No live reply or compaction was observed. Whether compaction runs inside an execution, and whether claim waits sit inside progress time, are open.
- Gauge's on-screen memory was not compared with Activity Monitor. The gap I explain is arithmetic from `vm_stat` and `top`.
- Splash's log clock does not reconcile exactly for request 87 (179 s between two lines that report 200 s).
- Token-derived step speeds were matched to engine lines by time and rate, not by a shared request id.
- The phone was not checked on a device.

## Sources

- Gauge code (read): `shared/face.js`, `shared/face-copy.js`, `service/main.ts`, `service/gauge.ts`, `service/src/collector.js`, `service/src/meter.js`, `bridge/opencode/index.js`, `bridge/opencode/stream.js`, `status/src/main.js`, `CHANGELOG.md`, `STATUS.md`, `README.md`.
- SDK 2.9.0 (`node_modules/@openchamber/sdk`): `API.md`, `GUEST_SERVICES.md`, `DOCUMENTATION.md`. These establish the extension surfaces, what the phone shows, and the OpenCode read grant.
- OpenChamber app (installed): `app.asar` (`isListedRead`), `Resources/opencode-server/chunks/serve-ph37kr4p.mjs` (compaction reducers, event names). These establish what the running server exposes.
- OpenCode binary `/opt/homebrew/bin/opencode` (2.4.2): event schemas for tool and compaction events.
- OpenCode database `~/.local/share/opencode/opencode.db` (read-only): compaction messages, tool parts and per-step tokens. These establish the reconciliations.
- Splash/llama-swap log `~/Library/Logs/llama-swap/stdout.log` (read-only): `Started`, `TTFT`, `Done` lines.
- Gauge `~/.config/openchamber/guest-data/gauge/state.json` (read-only): reply totals.
- llama.cpp server README, https://raw.githubusercontent.com/ggml-org/llama.cpp/master/tools/server/README.md, opened 2026-12-05 by webfetch. Establishes `return_progress` semantics.
- Commands run: `node scripts/against-engine-log.mjs` (8 of 8), `vm_stat`, `top -l 1`, `ps`, `lsof`, `grep` on logs and source.
