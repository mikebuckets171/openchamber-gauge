# What today’s OpenChamber update changes for Gauge
As of 2026-11-12

## Bottom line

Today’s stable update is **OpenChamber 2.7.1, “Extensions in your pocket,” released November 12**. Its direct benefit to Gauge is that OpenChamber now shows extension-provided **Work Status sections on phones and in the mobile app**. Gauge is exactly a Work Status section, and its existing interface is already built around narrow screens and taps. So if Gauge is installed, approved, and turned on in **Work Status → Choose sections**, it should now be usable from your phone without changing Gauge itself. ([2.7.1 release notes](https://github.com/openchamber/openchamber/releases/tag/v2.7.1); Gauge’s [manifest](../package.json#L27-L67), [README](../README.md#L13-L43), and [status page](../status/index.html#L5-L17))

Your recorded setup was OpenChamber 2.7.0. If you accepted today’s **stable** update, that takes you to 2.7.1. There is also today’s nightly Canary, `2.7.1-canary.20261112.17`; the project labels Canary as a nightly build and warns it may have rough edges. ([Canary release](https://github.com/openchamber/openchamber/releases/tag/canary))

## What changes—and what doesn’t

- **The Gauge readout gets a phone surface.** Gauge sets a mobile viewport and uses full-width content; its lines open on click/tap, and its README says nothing requires a mouse. That fits OpenChamber’s new mobile Work Status support. Its manifest already contributes `status/index.html` as a Work Status section and accepts OpenChamber `>=2.7.0`, so 2.7.1 meets Gauge’s declared minimum. ([Gauge UI](../status/index.html#L5-L19), [tap interaction](../status/main.ts#L372-L394), [manifest](../package.json#L27-L67))
- **No new Gauge workspace tab.** The release makes a separate workspace tab conditional on an extension supporting it. Gauge’s manifest contributes its Work Status section, but no full-page `contributes.page`; its intended place remains Work Status, not a new tab. ([2.7.1 release notes](https://github.com/openchamber/openchamber/releases/tag/v2.7.1); [Gauge manifest](../package.json#L32-L67))
- **No change to Gauge’s measurements or engine behavior is described.** This is an OpenChamber host update, not a Gauge release. Gauge remains read-only: its own README says it does not start inference, start a render, or change a setting. It still needs the same OpenCode stream and Gauge service for live readings. ([Gauge README](../README.md#L1-L7); [Gauge changelog](../CHANGELOG.md#L3-L35))
- **No Gauge reinstall or code change is indicated.** Gauge is currently 1.0.1, with its extension API requirement already set to `>=2.7.0`. Keep it enabled and approved; select Gauge in the Work Status chooser if it is not already selected. ([Gauge package](../package.json#L1-L3), [setup instructions](../README.md#L139-L157))

## Limit to keep in mind

The release notes explicitly promise that Work Status sections show on mobile, but I have not exercised Gauge’s live service-backed readings on a phone. The SDK documentation shipped in Gauge’s checkout is version 2.7.0-era and still describes mobile extensions as unsupported; that predates today’s host change. So the supported expectation is that the section can now appear and its tap UI fits; whether the phone receives Gauge’s live readings over your particular host connection remains unverified. ([2.7.1 release notes](https://github.com/openchamber/openchamber/releases/tag/v2.7.1); Gauge’s pinned [SDK version](../package.json#L69-L79) and [SDK API notes](../node_modules/@openchamber/sdk/API.md#L258-L258))

## Sources and applicability

- [OpenChamber 2.7.1 release](https://github.com/openchamber/openchamber/releases/tag/v2.7.1), official release dated Nov 12, 2026: establishes mobile display for extension Work Status sections and the conditional workspace-tab behavior. It does not name Gauge or claim that its live readings were tested on a phone.
- [OpenChamber Canary](https://github.com/openchamber/openchamber/releases/tag/canary), official rolling nightly page: identifies the Nov 12 build as `2.7.1-canary.20261112.17` and says to expect rough edges. This is relevant only if the installed channel is Canary.
- Local Gauge checkout: [`package.json`](../package.json) establishes version 1.0.1, minimum host version, and Work Status entry; [`README.md`](../README.md) describes tap/phone-oriented design, approval, and enablement; [`status/main.ts`](../status/main.ts) and [`status/index.html`](../status/index.html) show the actual touch interaction and fluid viewport; [`CHANGELOG.md`](../CHANGELOG.md) records the current service integration. These describe the checked-out Gauge source, not a live phone test.
- [OpenChamber update docs](https://docs.openchamber.dev/updates/): desktop app and OpenCode server are updated separately. This is why the host release should not be mistaken for a Gauge package release or an OpenCode upgrade.
