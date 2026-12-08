# Effect of the November 12 OpenChamber update on Gauge
As-of date: 2026-11-12

Questions:
- Which OpenChamber update was released today, and what changed?
- Which changes are relevant to Gauge's product, runtime, and supported integration?
- Is any Gauge action needed, or is the update independent of Gauge?

## Evidence

### First search batch — OpenChamber release status (search-only, accessed 2026-11-12)
- Official GitHub release search result: OpenChamber v2.7.0, published 2026-11-08 02:37:45Z; headline feature is `/new-extension`; summary mentions extensions can draw in chat, answer agent questions, act on sessions, add actions/@ rows, and offer updates. It also surfaced file viewers, miscellaneous fixes, and SDK changes. Exact source URL from result: https://github.com/openchamber/openchamber/releases/tag/v2.7.0. Search listing and the official changelog both point to v2.7.0 as latest stable; no Nov 12 release surfaced. Needs direct page inspection before relying on details.
- Official docs search result: desktop checks GitHub releases and installs only after user chooses and restarts; OpenChamber and its OpenCode server update separately. Exact URL from result: https://docs.openchamber.dev/updates/. Needs direct inspection; relevant only to distinguish host update from Gauge's separate package.
- Official homepage result lists v2.7.0 (Nov 8), v2.6.1 (Nov 4), v2.6.0 (Nov 2); secondary release tracker also lists v2.7.0 as latest on Nov 8. This is search-only and corroborative, not definitive proof no Canary/update occurred today.

### Direct inspection — official release/docs and Gauge checkout (accessed 2026-11-12)
- OpenChamber GitHub release page, “OpenChamber v2.7.0: Build your own extensions with /new-extension,” published Nov 8, 2026 at 02:37 UTC; release tag `v2.7.0`, commit `651a056`. Directly inspected: https://github.com/openchamber/openchamber/releases/tag/v2.7.0. The release calls out extensions (agent can build/install them; extensions can draw in chat, answer questions, act on sessions, add actions/@ rows, offer updates), Office/document viewing, file features, session totals/cache hit, mobile, session retention, and other host changes. Gauge-relevant finding: this is the first published release establishing the extension surface Gauge uses; the release itself does not describe a Gauge-specific behavior change.
- OpenChamber Updates docs, directly inspected: https://docs.openchamber.dev/updates/. Desktop checks GitHub releases; it asks before downloading and installs on restart. CLI/web updates are separate, and OpenChamber and OpenCode server update separately. This means seeing a host update is not itself a Gauge package update.
- Gauge `README.md` lines 33–43: explicit minimum OpenChamber 2.7.0; Gauge is a Work Status section, requires approval in Settings → Extensions, and prompt progress additionally needs OpenCode >=2.0.25. Lines 115–123 describe host-provided OpenCode URL/token and pushed readings with polling fallback. Lines 141–157 describe URL install, reapproval, and enabling the section.
- Gauge `package.json` lines 27–78: extension `apiVersion: 1`, minimum engine `>=2.7.0`, Work Status entry, service provides `opencode`, session event subscriptions, OpenCode plugin, and direct dependency on `@openchamber/sdk` `2.7.0`. This is checked-out source, not proof of the version currently installed in Michael's app.
- Gauge `CHANGELOG.md` lines 12–35 documents its 1.0.0 migration to OpenChamber's extension plumbing (host-named OpenCode address/token; app-managed data directory; push with fallback); lines 36–60 describe llama.cpp prompt progress and stream-reconnect handling. `package.json` says Gauge is 1.0.1.
- Local project note “Gauge 1.0: public, official SDK routes, one big thing” records the Nov 12 direction and shipped protocol decisions. The identified residual risk in that note is `/api/event` scope; not relevant to this release-effect question absent a new SDK/protocol change.

### Focused date check (search-only, accessed 2026-11-12)
- A query for `v2.7.1` returned no matching results, so this search-only failure is superseded by direct inspection of the official release listing below; it did not establish absence.

### Direct inspection — today's release, stable and Canary (accessed 2026-11-12)
- Official GitHub Releases page, directly inspected: https://github.com/openchamber/openchamber/releases. The page lists **OpenChamber v2.7.1: Extensions in your pocket** as Latest, released Nov 12 at 22:43 (time as displayed by GitHub), commit `f31748c`. Its headline change says extension blocks, Work Status sections, popovers and file editors show on phone/mobile app; an extension that supports it may get a workspace tab. Other changes include conversation search, memory organization, custom worktree commands, Work Status Tasks and Context sources, shell-command handling, secret requests, refreshed update delivery, and many general fixes.
- Official rolling Canary page, directly inspected: https://github.com/openchamber/openchamber/releases/tag/canary. It identifies `2.7.1-canary.20261112.17`, built from `d5c48e1`, and says it is the nightly build of main and may have rough edges. This establishes a Canary with today's date as well as the stable v2.7.1 release; it does not identify which channel Michael installed.
- v2.7.1 release's specific extensions/work-status benefits: extension-provided Work Status sections show on phone; general section says popovers and file editors work there too; a workspace tab is conditional on extension support. v2.7.1 also says extension panels scale with interface font size. The release notes do not single out Gauge or promise all panels become tabs.
- Gauge interaction and narrow-screen fit, directly checked in the current checkout: `status/index.html` lines 5–19 sets the viewport, full-width page/root, and responsive base layout; lines 111–161 use full-width rows, truncation/wrapping and tappable button styling. `status/main.ts` lines 372–394 binds line expansion to `click`; lines 574–580 report changing content height to the host. `README.md` lines 13–31 says details open one line at a time, nothing needs a mouse, and hover repeats tap content. This supports a phone-friendly UI; it is not a mobile device test.
- Gauge's `package.json` lines 27–67 declares `apiVersion: 1`, `engines.openchamber >=2.7.0`, `contributes.statusSection.entry: status/index.html`, service role `opencode`, session events, and no `contributes.page`. Thus v2.7.1 meets its stated minimum and Gauge is a status section, not a full-page workspace-tab contribution. This is a manifest-level compatibility check, not an end-to-end runtime test.
- The installed local `@openchamber/sdk` package is v2.7.0 (`package.json` lines 69–79) and its API docs (`API.md` lines 7 and 258) describe guests/status sections as web/desktop only and mobile unsupported. Applicability: these docs are from the pre-v2.7.1 SDK/host generation; the newer v2.7.1 release explicitly adds mobile display for Work Status sections. They do not establish whether Gauge's service callbacks/readings work end-to-end over a particular phone connection.

## Challenge pass

- **Claim: v2.7.1 is today's stable release and adds phone display for Gauge's kind of section.** Official [v2.7.1 release](https://github.com/openchamber/openchamber/releases/tag/v2.7.1), Nov 12 22:43 as displayed, headline passage: “extensions work on the phone” and “Work status sections ... show on the phone and in the mobile app.” Applicability: says section display, not a Gauge-specific test or a guarantee about every service-backed reading. **Supported, qualified** in answer.
- **Claim: Gauge is a Work Status section and is declared compatible with 2.7.1.** Checked-out `package.json` lines 27–67 declares status section entry and minimum `>=2.7.0`; release's host version is 2.7.1. The package does not declare `contributes.page`. Applicability: manifest contract only; no live host/device handshake verified. **Supported** for type/minimum; “no workspace tab” is a reasoned inference from absence of a page contribution and the release's conditional tab wording.
- **Claim: Gauge's existing UI can be used without a mouse and adapts to a narrow viewport.** `status/index.html` lines 5–19 sets `width=device-width` and full-width root; lines 111–161 define full-width, tap-sized buttons and overflow handling; `status/main.ts` 372–394 opens details on `click`; README lines 13–31 says no mouse is needed and hover duplicates tap. Applicability: code supports touch interaction and narrow layouts; no rendered mobile screenshot/device run was performed. **Supported, qualified** as “fits/should be usable,” not verified visually on a phone.
- **Claim: no Gauge-specific measurement, engine, or approval change is required by the release.** The 2.7.1 release lists host features and does not name Gauge; local `CHANGELOG.md` lines 12–60 and README lines 7, 47–123 describe current Gauge read-only/service/stream behavior. This establishes the current implementation and that no Gauge-specific release instruction was found, not that host changes can never affect a runtime. **Qualified** as “no change is described / no Gauge package change is indicated”; live readings remain unverified.
- **Claim: the daily Canary is `2.7.1-canary.20261112.17` and may be rough.** Official [rolling Canary page](https://github.com/openchamber/openchamber/releases/tag/canary) gives that build identifier and says it is the nightly build and to expect rough edges. Applicability: only if the installed channel is Canary; the setup note lists 2.7.0 but does not prove which update the user accepted. **Supported, qualified**.
- **Claim: OpenChamber and OpenCode server update separately.** Official [update docs](https://docs.openchamber.dev/updates/) says a new OpenCode update is offered separately and the server restarts afterwards. Applicability: does not establish the actual bundled OpenCode version after the user's update. **Supported**; answer limits this to distinguishing the app update from server/Gauge package updates.
- **Unresolved:** no phone or mobile-app run was made. The checked-in SDK 2.7.0 docs say mobile guests are unsupported, while the newer host release explicitly adds Work Status section display. Whether Gauge's event/service readings arrive over Michael's exact phone/host connection cannot be concluded from the release notes and repository alone; answer states this limit.

<!-- sources:auto:start -->
## Sources consulted (automatic)

Taken from this chat's tool calls: 6 searches, 7 pages opened, 0 could not be opened, 0 blocked by policy, 32 other search results not cited.

Tool-log inventory only: a completed fetch does not establish a usable supporting passage. Search excerpts are not original-page verification.

### Pages opened
- <https://github.com/openchamber/openchamber/releases/tag/v2.7.0>, webfetch, 2026-11-12
- [Updates](https://docs.openchamber.dev/updates/), webfetch, 2026-11-12
- <https://github.com/openchamber/openchamber/blob/main/CHANGELOG.md>, webfetch, 2026-11-12
- <https://github.com/openchamber/openchamber/releases>, webfetch, 2026-11-12
- <https://github.com/openchamber/openchamber/releases/tag/canary>, webfetch, 2026-11-12
- [Build an extension](https://docs.openchamber.dev/sdk/), webfetch, 2026-11-12
- <https://github.com/openchamber/openchamber/releases/tag/v2.7.1>, webfetch, 2026-11-12

### Searches
- OpenChamber release November 12 2026 changelog update
- site:github.com OpenChamber releases November 2026 2.7.0
- OpenChamber changelog latest release November 2026 desktop
- site:openchamber.dev OpenChamber update November 12 2026
- OpenChamber v2.7.1 release November 12 2026 latest Canary update
- site:github.com/openchamber/openchamber/releases/tag/canary OpenChamber Canary 20261112

<!-- sources:auto:end -->
