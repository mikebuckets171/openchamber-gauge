// service/main.ts
import http from "node:http";
import fs2 from "node:fs";
import os2 from "node:os";
import path4 from "node:path";
import { createHash as createHash2 } from "node:crypto";
// node_modules/@openchamber/sdk/dist/scrollbar-style.js
var GUEST_SCROLLING_ATTRIBUTE = "data-oc-scrolling";
var GUEST_SCROLLBAR_CSS = `
:root {
  /* Quiet at rest like the app's own thumbs; hover gives a clear grab target. */
  --oc-scrollbar-thumb: color-mix(in srgb, var(--oc-muted, currentColor) 18%, transparent);
  --oc-scrollbar-thumb-hover: color-mix(in srgb, var(--oc-muted, currentColor) 36%, transparent);
  scrollbar-gutter: stable;
}
* {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}
:hover, [${GUEST_SCROLLING_ATTRIBUTE}] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [${GUEST_SCROLLING_ATTRIBUTE}] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [${GUEST_SCROLLING_ATTRIBUTE}]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [${GUEST_SCROLLING_ATTRIBUTE}] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;
function installGuestScrollbarActivity(doc) {
  const root = doc.documentElement;
  if (root.hasAttribute("data-oc-scrollbar-activity"))
    return;
  root.setAttribute("data-oc-scrollbar-activity", "");
  const timers = new WeakMap;
  doc.addEventListener("scroll", (event) => {
    const target = event.target === doc ? root : event.target;
    if (!(target instanceof Element))
      return;
    if (!target.hasAttribute("data-oc-scrolling"))
      target.setAttribute("data-oc-scrolling", "");
    const pending = timers.get(target);
    if (pending !== undefined)
      clearTimeout(pending);
    timers.set(target, setTimeout(() => {
      timers.delete(target);
      target.removeAttribute("data-oc-scrolling");
    }, 1000));
  }, { capture: true, passive: true });
}
var GUEST_SCROLLBAR_SCRIPT = `(${installGuestScrollbarActivity.toString()})(document);`;
// node_modules/@openchamber/sdk/dist/manifest.js
var GUEST_PROVIDER_LOGO_BYTES_MAX = 1024 * 1024;
var TRACKER_URL_TOKENS = ["{id}", "{segment}", "{segments+}"];
var TRACKER_URL_TOKEN_SET = new Set(TRACKER_URL_TOKENS);
// node_modules/@openchamber/sdk/dist/session-events.js
var GUEST_SESSION_EVENT_TYPES = [
  "turn-finished",
  "turn-failed",
  "permission-asked",
  "question-asked",
  "turn-started",
  "session-created",
  "session-archived",
  "session-deleted"
];
var SESSION_EVENTS_IDLE_MS = 10 * 60000;
var EVENT_TYPES = new Set(GUEST_SESSION_EVENT_TYPES);
// node_modules/@openchamber/sdk/dist/service-host.js
var SERVICE_HOST_PATH = "/service/call";
var OPENCHAMBER_HOST_CALLBACK_URL_ENV = "OPENCHAMBER_HOST_CALLBACK_URL";
var SERVICE_HOST_TIMEOUT_MS = 30000;
var SERVICE_SCHEDULE_IDLE_MS = 10 * 60000;
var MENTIONS_IDLE_MS = 10 * 60000;
class ServiceHostError extends Error {
  code;
  status;
  constructor(message, code, status) {
    super(message);
    this.name = "ServiceHostError";
    this.code = code;
    this.status = status;
  }
}
var createServiceHost = ({ env }) => {
  const call = async (method, input) => {
    const base = env[OPENCHAMBER_HOST_CALLBACK_URL_ENV];
    const token = env.OPENCHAMBER_SERVICE_TOKEN;
    if (!base || !token)
      throw new ServiceHostError("This service was not started by OpenChamber.", "HOST_UNAVAILABLE", 0);
    let response;
    try {
      response = await fetch(`${base.replace(/\/+$/, "")}${SERVICE_HOST_PATH}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ method, input }),
        signal: AbortSignal.timeout(SERVICE_HOST_TIMEOUT_MS)
      });
    } catch {
      throw new ServiceHostError("OpenChamber did not answer.", "HOST_UNAVAILABLE", 0);
    }
    const body = await response.json().catch(() => null);
    if (response.ok && body?.result !== undefined)
      return body.result;
    throw new ServiceHostError(body?.error?.message ?? `OpenChamber answered HTTP ${response.status}.`, body?.error?.code ?? "HOST_UNAVAILABLE", response.status);
  };
  return {
    sessions: {
      start: (input) => call("sessions.start", input),
      send: (sessionId, prompt) => call("sessions.send", { sessionId, prompt }),
      retry: (sessionId) => call("sessions.retry", { sessionId }),
      status: (sessionId) => call("sessions.status", { sessionId }),
      lastReply: (sessionId) => call("sessions.lastReply", { sessionId }),
      stop: (sessionId) => call("sessions.stop", { sessionId }),
      answerPermission: (sessionId, requestId, answer) => call("sessions.answerPermission", { sessionId, requestId, ...answer }),
      answerForm: (sessionId, formId, values, message) => call("sessions.answerForm", { sessionId, formId, values, ...message === undefined ? {} : { message } })
    },
    setInstructions: (directory, text) => call("instructions.set", { directory, text }),
    emit: (topic, data) => call("panels.emit", { topic, data }),
    readSettings: () => call("settings.read", {}).then(({ settings }) => settings),
    readLocale: () => call("locale.read", {}).then(({ locale }) => locale),
    opencodePlugin: {
      getOptions: () => call("opencodePlugin.getOptions", {}),
      setOptions: (options, update) => {
        const input = { options };
        if (update?.unset !== undefined)
          input.unset = update.unset;
        if (update?.replace !== undefined)
          input.replace = update.replace;
        return call("opencodePlugin.setOptions", input);
      }
    },
    needsConfiguration: (message) => call("status.set", { needsConfiguration: message }),
    setMark: (target, mark) => call("marks.set", { target, mark }),
    notify: (input) => call("notifications.send", input),
    providerAccounts: {
      list: () => call("providerAccounts.list", {}).then(({ providers }) => providers),
      activate: (input) => call("providerAccounts.activate", input)
    }
  };
};
// node_modules/@openchamber/sdk/dist/file-editor.js
var patternExpressions = new Map;
// node_modules/@openchamber/sdk/dist/opencode-plugin.js
var RESERVED_OPTION_KEYS = new Set(["prototype", "constructor"]);
// node_modules/@openchamber/sdk/dist/contract.js
var GUEST_FILE_STAT_KINDS = ["file", "directory", "other", "missing"];
var GUEST_GENERATE_LATE_KEEP_MS = 60 * 60000;
var HOST_REQUEST_ERROR_CODES = [
  "HOST_UNAVAILABLE",
  "HOST_TIMEOUT",
  "HOST_REJECTED",
  "DISCONNECTED",
  "DISABLED",
  "BAD_PATH",
  "NO_INTEGRATION",
  "NO_SERVICE",
  "SERVICE_FAILED",
  "REQUEST_FAILED",
  "RESPONSE_TOO_LARGE",
  "NO_SESSION",
  "SESSION_BUSY",
  "NOT_GRANTED",
  "NO_DIRECTORY",
  "NOT_FOUND",
  "FILE_TOO_LARGE",
  "DENIED",
  "NO_MODEL",
  "MODEL_FAILED",
  "TOO_MANY_NOTIFICATIONS",
  "UNSUPPORTED"
];
var SERVICE_STATUS_VALUES = ["stopped", "starting", "ready", "failed"];
var hostRequestErrorCodeSet = new Set(HOST_REQUEST_ERROR_CODES);
var serviceStatusSet = new Set(SERVICE_STATUS_VALUES);
var fileStatKindSet = new Set(GUEST_FILE_STAT_KINDS);
var HOST_PUSH_TYPES = new Set([
  "workspace",
  "shells",
  "knowledge",
  "workflow-runs",
  "ready",
  "directory",
  "session",
  "connection",
  "settings",
  "opencode-plugin-options",
  "session-lifecycle",
  "item",
  "resolve",
  "action",
  "service-event",
  "status-control-event",
  "popover-closed",
  "file-open",
  "file-snapshot",
  "file-saved",
  "generate-late",
  "microphone-audio",
  "microphone-ended"
]);
// node_modules/@openchamber/sdk/dist/service-providers.js
var BROWSER_CONTROL_ACTIONS = [
  "browser.open",
  "browser.snapshot",
  "browser.click",
  "browser.type",
  "browser.select",
  "browser.scroll",
  "browser.back",
  "browser.forward",
  "browser.inspect",
  "browser.capture",
  "browser.resize",
  "browser.close"
];
var BROWSER_PROVIDER_IDLE_MS = 10 * 60000;
var CONTROL_ACTIONS = new Set(BROWSER_CONTROL_ACTIONS);
var SOURCE_CONTROL_PROVIDER_IDLE_MS = 10 * 60000;
var NOTIFICATIONS_PROVIDER_IDLE_MS = 10 * 60000;
var TRACKER_PROVIDER_IDLE_MS = 10 * 60000;
var QUOTA_PROVIDER_IDLE_MS = 10 * 60000;
// node_modules/@openchamber/sdk/dist/service-surface.js
var SURFACE_CONTROLLERS = ["none", "agent", "user"];
var CONTROLLERS = new Set(SURFACE_CONTROLLERS);
// shared/models.ts
var modelDisplayName = (id) => {
  const trimmed = id.trim();
  if (!trimmed)
    return "";
  const withoutQuant = trimmed.split(":")[0] ?? "";
  const last = withoutQuant.slice(withoutQuant.lastIndexOf("/") + 1);
  return last.replace(/-GGUF$/i, "");
};

// shared/receipt.ts
var whole = (value) => typeof value === "number" && Number.isFinite(value) && value > 0 ? Math.round(value) : 0;
var splitTurn = (input) => {
  const writeMs = whole(input.writeMs);
  const totalMs = Math.max(whole(input.totalMs), writeMs);
  const toolMs = Math.min(whole(input.toolMs), totalMs - writeMs);
  const readMs = Math.min(whole(input.readMs), totalMs - writeMs - toolMs);
  return { totalMs, readMs, waitMs: totalMs - writeMs - toolMs - readMs, writeMs, toolMs };
};

// shared/tokens.ts
var tokensFromChars = (chars) => {
  if (!Number.isFinite(chars) || chars <= 0)
    return 0;
  return Math.ceil(chars / 4);
};

// service/gauge.ts
import { execFile } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
var execFileAsync = promisify(execFile);
var DEMAND_MS = 1e4;
var demandAt = 0;
var wanted = (now) => now - demandAt < DEMAND_MS;
var MAC_EVERY_MS = 2000;
var UNIT = { K: 2 ** 10, M: 2 ** 20, G: 2 ** 30, T: 2 ** 40 };
var parseVmStat = (text, memsize) => {
  const pageSize = Number(/^Mach Virtual Memory Statistics: \(page size of (\d{1,6}) bytes\)$/m.exec(text)?.[1]);
  if (!(Number.isSafeInteger(pageSize) && pageSize >= 1024 && pageSize <= 65536))
    return null;
  if (!(Number.isSafeInteger(memsize) && memsize > 0))
    return null;
  const pages = (label) => {
    const match = new RegExp(`^${label}:[ ]+(\\d{1,16})\\.$`, "m").exec(text);
    return match ? Number(match[1]) : null;
  };
  const free = pages("Pages free");
  const speculative = pages("Pages speculative") ?? 0;
  const fileBacked = pages("File-backed pages");
  if (free === null || fileBacked === null)
    return null;
  return Math.max(0, memsize - (free + speculative + fileBacked) * pageSize);
};
var parseSysctl = (text) => {
  const value = (key) => new RegExp(`^${key.replaceAll(".", "\\.")}: (.+)$`, "m").exec(text)?.[1]?.trim();
  const level = value("kern.memorystatus_vm_pressure_level");
  const pressure = level === "1" ? "normal" : level === "2" ? "warning" : level === "4" ? "critical" : null;
  const mem = Number(value("hw.memsize"));
  const swap = /(?:^|\s)used = (\d{1,12}(?:\.\d{1,2})?)([KMGT])(?=\s|$)/.exec(value("vm.swapusage") ?? "");
  return {
    pressure,
    totalBytes: Number.isSafeInteger(mem) && mem > 0 ? mem : null,
    swapUsedBytes: swap ? Math.round(Number(swap[1]) * UNIT[swap[2]]) : null
  };
};
var mac = null;
var macBusy = false;
var sampleMac = async () => {
  if (macBusy || process.platform !== "darwin")
    return;
  macBusy = true;
  try {
    const run = async (file, args) => {
      try {
        const { stdout } = await execFileAsync(file, args, { encoding: "utf8", timeout: 2000, maxBuffer: 256 * 1024 });
        return String(stdout);
      } catch {
        return "";
      }
    };
    const [vm, ctl] = await Promise.all([
      run("/usr/bin/vm_stat", []),
      run("/usr/sbin/sysctl", ["-i", "vm.swapusage", "kern.memorystatus_vm_pressure_level", "hw.memsize"])
    ]);
    const parsed = parseSysctl(ctl);
    const totalBytes = parsed.totalBytes ?? os.totalmem();
    mac = { ...parsed, totalBytes, usedBytes: parseVmStat(vm, totalBytes), at: Date.now() };
  } finally {
    macBusy = false;
  }
};
var PROGRESS_DIR = process.env.GAUGE_PROGRESS_DIR || path.join(os.homedir(), ".cache", "gauge", "prompt-progress");
var MAX_WRITERS = 16;
var MAX_ENTRIES = 16;
var MAX_FILE_BYTES = 64 * 1024;
var PROGRESS_EVERY_MS = 400;
var modelKey = (modelId) => createHash("sha256").update(`gauge-model-v1\x00${modelId}`).digest("hex");
var sessionKey = (sessionId) => createHash("sha256").update(`gauge-session-v1\x00${sessionId}`).digest("hex");
var count = (value) => Number.isSafeInteger(value) && value >= 0;
var readProgressEntries = (dir, now) => {
  const out = [];
  let names;
  try {
    names = fs.readdirSync(dir).filter((name) => !name.startsWith(".") && name.endsWith(".json")).slice(0, MAX_WRITERS);
  } catch {
    return out;
  }
  for (const name of names) {
    const file = path.join(dir, name);
    let doc;
    try {
      const info = fs.lstatSync(file);
      if (!info.isFile() || info.size > MAX_FILE_BYTES)
        continue;
      doc = JSON.parse(fs.readFileSync(file, "utf8"));
    } catch {
      continue;
    }
    const record = doc;
    if (!record || record.schemaVersion !== 1 || !Array.isArray(record.entries))
      continue;
    if (typeof record.expiresAtMs !== "number" || record.expiresAtMs <= now)
      continue;
    for (const raw of record.entries.slice(0, MAX_ENTRIES)) {
      const e = raw;
      if (!e || typeof e.sessionKey !== "string")
        continue;
      if (e.kind !== "primary" && e.kind !== "compaction")
        continue;
      if (typeof e.requestID !== "string" || e.requestID.length === 0 || e.requestID.length > 128)
        continue;
      if (e.requestID.endsWith(":done") || e.requestID.endsWith(":live"))
        continue;
      if (!count(e.total) || e.total === 0 || !count(e.cache) || !count(e.processed))
        continue;
      if (e.cache > e.processed || e.processed > e.total)
        continue;
      if (typeof e.observedAtMs !== "number" || e.observedAtMs > now + 1000)
        continue;
      if (typeof e.expiresAtMs !== "number" || e.expiresAtMs <= now)
        continue;
      const timeMs = typeof e.timeMs === "number" && Number.isFinite(e.timeMs) && e.timeMs >= 0 ? e.timeMs : 0;
      out.push({
        sessionKey: e.sessionKey,
        kind: e.kind,
        requestID: e.requestID,
        total: e.total,
        cache: e.cache,
        processed: e.processed,
        timeMs,
        observedAt: e.observedAtMs
      });
    }
  }
  return out;
};
var reads = new Map;
var READS_CAP = 256;
var READS_TTL_MS = 10 * 60000;
var readKey = (entry) => `${entry.sessionKey}:${entry.kind}:${entry.requestID}`;
var pruneReads = (now) => {
  for (const [key, record] of reads)
    if (now - record.at > READS_TTL_MS)
      reads.delete(key);
  while (reads.size > READS_CAP) {
    const oldest = reads.keys().next();
    if (oldest.done)
      break;
    reads.delete(oldest.value);
  }
};
var unreadMs = (record) => Math.max(0, (record.engineMs ?? record.ms) - record.taken);
var noteRead = (entry) => {
  const key = readKey(entry);
  const record = reads.get(key);
  if (!record) {
    reads.set(key, { ms: entry.timeMs, engineMs: null, taken: 0, at: entry.observedAt });
    pruneReads(entry.observedAt);
    return;
  }
  if (entry.timeMs > record.ms)
    record.ms = entry.timeMs;
  if (entry.observedAt > record.at)
    record.at = entry.observedAt;
  pruneReads(entry.observedAt);
};
var noteEnginePrefill = (entry) => {
  if (!Number.isFinite(entry.prefillMs) || entry.prefillMs < 0)
    return;
  const key = readKey(entry);
  const record = reads.get(key);
  if (record) {
    record.engineMs = Math.max(record.engineMs ?? 0, entry.prefillMs);
    return;
  }
  if (reads.size >= READS_CAP)
    pruneReads(Date.now());
  if (reads.size >= READS_CAP)
    return;
  reads.set(key, { ms: 0, engineMs: entry.prefillMs, taken: 0, at: Date.now() });
};
var takeReadMs = (sessionIds) => {
  let sum = 0;
  for (const id of sessionIds) {
    const prefix = `${sessionKey(id)}:`;
    for (const [key, record] of reads) {
      if (!key.startsWith(prefix))
        continue;
      const ms = unreadMs(record);
      if (ms <= 0)
        continue;
      sum += ms;
      record.taken += ms;
    }
  }
  return sum;
};
var readEngineEntries = (dir, now) => {
  const out = [];
  let names;
  try {
    names = fs.readdirSync(dir).filter((name) => !name.startsWith(".") && name.endsWith(".json")).slice(0, MAX_WRITERS);
  } catch {
    return out;
  }
  for (const name of names) {
    let doc;
    try {
      const file = path.join(dir, name);
      const info = fs.lstatSync(file);
      if (!info.isFile() || info.size > MAX_FILE_BYTES)
        continue;
      doc = JSON.parse(fs.readFileSync(file, "utf8"));
    } catch {
      continue;
    }
    const record = doc;
    if (!record || record.schemaVersion !== 1 || !Array.isArray(record.entries))
      continue;
    for (const raw of record.entries.slice(0, MAX_ENTRIES)) {
      const e = raw;
      const done = e?.done;
      if (!e || typeof e.requestID !== "string" || typeof e.sessionKey !== "string" || !done)
        continue;
      if (e.kind !== "primary")
        continue;
      if (typeof e.expiresAtMs !== "number" || e.expiresAtMs <= now)
        continue;
      if (typeof e.endedAtMs !== "number" || !Number.isFinite(e.endedAtMs) || e.endedAtMs > now + 1000)
        continue;
      const tokens = done.tokens;
      const tps = done.tps;
      if (!Number.isSafeInteger(tokens) || tokens <= 0)
        continue;
      if (typeof tps !== "number" || !Number.isFinite(tps) || tps <= 0 || tps > 5000)
        continue;
      const hash = typeof e.modelKey === "string" ? e.modelKey : null;
      const prefillMs = typeof done.prefillMs === "number" && Number.isFinite(done.prefillMs) && done.prefillMs >= 0 ? Math.round(done.prefillMs) : null;
      const promptTokens = count(done.promptTokens) && done.promptTokens > 0 ? done.promptTokens : null;
      const cached = count(done.cached) ? done.cached : null;
      out.push({
        id: e.requestID,
        requestID: e.requestID.replace(/:done$/, ""),
        sessionKey: e.sessionKey,
        modelKey: hash,
        tokens,
        tps,
        prefillMs,
        promptTokens,
        cached,
        endedAt: e.endedAtMs
      });
    }
  }
  return out;
};
var engineCache = null;
var ENGINE_EVERY_MS = 200;
var engineFigures = (now, fresh = false) => {
  if (fresh || !engineCache || now - engineCache.at >= ENGINE_EVERY_MS) {
    engineCache = { at: now, entries: readEngineEntries(PROGRESS_DIR, now) };
  }
  return engineCache.entries;
};
var readLiveEntries = (dir, now) => {
  const out = [];
  let names;
  try {
    names = fs.readdirSync(dir).filter((name) => !name.startsWith(".") && name.endsWith(".json")).slice(0, MAX_WRITERS);
  } catch {
    return out;
  }
  for (const name of names) {
    let doc;
    try {
      const file = path.join(dir, name);
      const info = fs.lstatSync(file);
      if (!info.isFile() || info.size > MAX_FILE_BYTES)
        continue;
      doc = JSON.parse(fs.readFileSync(file, "utf8"));
    } catch {
      continue;
    }
    const record = doc;
    if (!record || record.schemaVersion !== 1 || !Array.isArray(record.entries))
      continue;
    for (const raw of record.entries.slice(0, MAX_ENTRIES)) {
      const e = raw;
      if (!e || typeof e.sessionKey !== "string" || e.kind !== "live")
        continue;
      if (typeof e.expiresAtMs !== "number" || e.expiresAtMs <= now)
        continue;
      if (typeof e.observedAtMs !== "number" || e.observedAtMs > now + 1000)
        continue;
      const tps = e.tps;
      const tokens = e.tokens;
      if (typeof tps !== "number" || !Number.isFinite(tps) || tps <= 0 || tps > 5000)
        continue;
      if (!Number.isSafeInteger(tokens) || tokens <= 0)
        continue;
      out.push({
        sessionKey: e.sessionKey,
        modelKey: typeof e.modelKey === "string" ? e.modelKey : null,
        tps,
        tokens,
        observedAt: e.observedAtMs
      });
    }
  }
  return out;
};
var liveCache = null;
var LIVE_EVERY_MS = 200;
var liveEntries = (now) => {
  if (!liveCache || now - liveCache.at >= LIVE_EVERY_MS) {
    liveCache = { at: now, entries: readLiveEntries(PROGRESS_DIR, now) };
  }
  return liveCache.entries;
};
var liveRateFor = (sessionIds, model, now) => {
  if (sessionIds.length === 0)
    return null;
  const keys = new Set(sessionIds.map(sessionKey));
  const wanted = model && model !== "*" ? modelKey(model) : null;
  let best = null;
  for (const entry of liveEntries(now)) {
    if (!keys.has(entry.sessionKey))
      continue;
    if (wanted && entry.modelKey && entry.modelKey !== wanted)
      continue;
    if (!best || entry.observedAt > best.observedAt)
      best = entry;
  }
  return best;
};
var progressCache = null;
var progressEntries = (now) => {
  if (!progressCache || now - progressCache.at >= PROGRESS_EVERY_MS) {
    progressCache = { at: now, entries: readProgressEntries(PROGRESS_DIR, now) };
    for (const entry of progressCache.entries)
      noteRead(entry);
  }
  return progressCache.entries;
};
var promptFor = (sessionIds, now) => {
  if (sessionIds.length === 0)
    return null;
  const entries = progressEntries(now);
  const keys = new Set(sessionIds.map(sessionKey));
  let best = null;
  for (const entry of entries) {
    if (!keys.has(entry.sessionKey))
      continue;
    if (!best || entry.observedAt > best.observedAt) {
      const { sessionKey: _ignored, ...reading } = entry;
      best = reading;
    }
  }
  return best;
};
var COMFY_ORIGINS = (process.env.GAUGE_COMFY_URL || "http://127.0.0.1:18188,http://127.0.0.1:8188,http://127.0.0.1:8000").split(",").map((value) => value.trim()).filter(Boolean);
var COMFY_RUNNING_MS = 2000;
var COMFY_IDLE_MS = 1e4;
var COMFY_OFFLINE_MS = 30000;
var STEP_FRESH_MS = 60000;
var comfyOrigin = null;
var comfyNextAt = 0;
var comfyBusy = false;
var render = null;
var runningId = null;
var startedAt = null;
var seenQueued = new Set;
var steps = new Map;
var socket = null;
var socketOrigin = null;
var parseJobs = (body) => {
  const jobs = body?.jobs;
  if (!Array.isArray(jobs))
    return null;
  const out = [];
  for (const raw of jobs) {
    const job = raw;
    if (!job || typeof job.id !== "string" || typeof job.status !== "string")
      continue;
    out.push({
      id: job.id,
      status: job.status,
      ...typeof job.create_time === "number" && Number.isFinite(job.create_time) ? { create_time: job.create_time } : {}
    });
  }
  return out;
};
var fetchJobs = async (origin) => {
  try {
    const url = new URL("/api/jobs", origin);
    url.searchParams.set("status", "in_progress,pending");
    url.searchParams.set("limit", "32");
    const response = await fetch(url, { signal: AbortSignal.timeout(1500), redirect: "manual" });
    if (!response.ok) {
      response.body?.cancel().catch(() => {
        return;
      });
      return null;
    }
    return parseJobs(await response.json());
  } catch {
    return null;
  }
};
var openSocket = (origin) => {
  if (socket && socketOrigin === origin)
    return;
  closeSocket();
  const WS = globalThis.WebSocket;
  if (!WS)
    return;
  try {
    const url = new URL(`/ws?clientId=gauge-${randomUUID()}`, origin);
    url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
    const ws = new WS(url);
    socket = ws;
    socketOrigin = origin;
    ws.addEventListener("message", (event) => {
      if (typeof event.data !== "string" || event.data.length > 64 * 1024)
        return;
      try {
        const message = JSON.parse(event.data);
        if (message.type !== "progress" || !message.data)
          return;
        const { value, max, prompt_id: id } = message.data;
        if (typeof id !== "string" || !count(value) || !count(max) || max === 0 || value > max)
          return;
        steps.set(id, { value, max, at: Date.now() });
        if (steps.size > 64)
          steps.delete(steps.keys().next().value);
      } catch {}
    });
    const drop = () => {
      if (socket === ws) {
        socket = null;
        socketOrigin = null;
      }
    };
    ws.addEventListener("close", drop);
    ws.addEventListener("error", drop);
  } catch {
    socket = null;
    socketOrigin = null;
  }
};
var closeSocket = () => {
  const ws = socket;
  socket = null;
  socketOrigin = null;
  try {
    ws?.close();
  } catch {}
};
var pollComfy = async (now) => {
  if (comfyBusy || now < comfyNextAt)
    return;
  comfyBusy = true;
  try {
    let jobs = null;
    let found = null;
    for (const origin of comfyOrigin ? [comfyOrigin, ...COMFY_ORIGINS.filter((o) => o !== comfyOrigin)] : COMFY_ORIGINS) {
      jobs = await fetchJobs(origin);
      if (jobs) {
        found = origin;
        break;
      }
    }
    comfyOrigin = found;
    if (!jobs || !found) {
      render = null;
      runningId = null;
      closeSocket();
      comfyNextAt = Date.now() + COMFY_OFFLINE_MS;
      return;
    }
    const running = jobs.find((job) => job.status === "in_progress") ?? null;
    const pending = jobs.filter((job) => job.status === "pending");
    for (const job of pending)
      seenQueued.add(job.id);
    if (running) {
      if (runningId !== running.id) {
        runningId = running.id;
        startedAt = seenQueued.has(running.id) ? Date.now() : running.create_time ?? null;
        seenQueued.delete(running.id);
      }
      openSocket(found);
      const step = steps.get(running.id) ?? null;
      render = {
        state: "running",
        startedAt,
        queued: pending.length,
        step: step && Date.now() - step.at < STEP_FRESH_MS ? step : null
      };
      comfyNextAt = Date.now() + COMFY_RUNNING_MS;
    } else {
      runningId = null;
      render = pending.length > 0 ? { state: "queued", startedAt: null, queued: pending.length, step: null } : null;
      if (pending.length === 0)
        closeSocket();
      comfyNextAt = Date.now() + (pending.length > 0 ? COMFY_RUNNING_MS : COMFY_IDLE_MS);
    }
    if (seenQueued.size > 256)
      seenQueued.clear();
  } finally {
    comfyBusy = false;
  }
};
var SPLASH_RUNTIME_DIR = process.env.GAUGE_SPLASH_RUNTIME_DIR || path.join(os.homedir(), "Library", "Application Support", "Splash", "runtime");
var MODEL_EVERY_MS = 3000;
var MODEL_GIVE_UP_MS = 30000;
var MODEL_FILE_BYTES = 64 * 1024;
var parseServeRecord = (file, body) => {
  const name = /^serve-(\d{1,5})\.json$/.exec(file);
  if (!name)
    return null;
  const port = Number(name[1]);
  if (!Number.isSafeInteger(port) || port <= 0 || port > 65535)
    return null;
  const record = body;
  if (!record || record.phase !== "ready")
    return null;
  const pid = record.pid;
  if (!Number.isSafeInteger(pid) || pid <= 0)
    return null;
  return { port, pid };
};
var parseServeLock = (file, body) => {
  const name = /^serve-(\d{1,5})\.lock$/.exec(file);
  if (!name)
    return null;
  const port = Number(name[1]);
  if (!Number.isSafeInteger(port) || port <= 0 || port > 65535)
    return null;
  const record = body;
  if (!record || record.port !== port)
    return null;
  const pid = record.pid;
  if (!Number.isSafeInteger(pid) || pid <= 0)
    return null;
  const model = record.model;
  if (typeof model !== "string" || !model.trim())
    return null;
  return { port, pid, model: model.trim() };
};
var parseSplashStatus = (body) => {
  const doc = body;
  if (!doc || doc.ready !== true)
    return null;
  const transport = doc.transport ?? {};
  if (transport.stopped === true || transport.recovering === true || transport.status_stale === true)
    return null;
  const weights = doc.weights ?? {};
  if (weights.released === true)
    return null;
  const instance = doc.instance ?? {};
  const model = instance.model;
  if (typeof model !== "string" || !model.trim())
    return null;
  const pid = instance.pid;
  const port = instance.port;
  if (!Number.isSafeInteger(pid) || !Number.isSafeInteger(port))
    return null;
  const started = Number(instance.started_at);
  const requests = doc.active_requests;
  return {
    pid,
    port,
    model: model.trim(),
    startedAt: Number.isFinite(started) ? Math.round(started * 1000) : 0,
    serving: Array.isArray(requests) && requests.length > 0
  };
};
var splitModelName = (model) => {
  const trimmed = model.trim();
  const colon = trimmed.lastIndexOf(":");
  const variant = colon > 0 ? trimmed.slice(colon + 1) : "";
  const base = (colon > 0 ? trimmed.slice(0, colon) : trimmed).replace(/-GGUF$/i, "");
  const slash = base.indexOf("/");
  let name = slash > 0 && !base.slice(slash + 1).includes("/") ? base.slice(slash + 1) : base;
  const omlx = trimmed.startsWith("omlx/");
  if (omlx)
    name = name.replace(/-[0-9a-f]{8}$/i, "");
  const quant = omlx && variant === "split" ? "" : variant;
  return { name, quant: /^[A-Za-z0-9_.-]{1,32}$/.test(quant) ? quant : null };
};
var readJsonFile = (file) => {
  try {
    const info = fs.lstatSync(file);
    if (!info.isFile() || info.size > MODEL_FILE_BYTES)
      return null;
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return null;
  }
};
var recordTime = (dir, name) => {
  try {
    return Math.round(fs.statSync(path.join(dir, name)).mtimeMs);
  } catch {
    return 0;
  }
};
var processAlive = (pid) => {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return error.code === "EPERM";
  }
};
var fetchSplashStatus = async (port) => {
  try {
    const response = await fetch(`http://127.0.0.1:${port}/status`, {
      signal: AbortSignal.timeout(1500),
      redirect: "manual",
      headers: { Accept: "application/json" }
    });
    if (!response.ok) {
      response.body?.cancel().catch(() => {
        return;
      });
      return null;
    }
    return parseSplashStatus(await response.json());
  } catch {
    return null;
  }
};
var discoverSplash = async (dir = SPLASH_RUNTIME_DIR, read = fetchSplashStatus) => {
  let names;
  try {
    names = fs.readdirSync(dir).filter((name) => name.startsWith("serve-") && name.endsWith(".json")).map((name) => ({ name, at: recordTime(dir, name) })).sort((a, b) => b.at - a.at).slice(0, 16).map((entry) => entry.name);
  } catch {
    return [];
  }
  const found = [];
  for (const name of names) {
    const record = parseServeRecord(name, readJsonFile(path.join(dir, name)));
    if (!record)
      continue;
    if (!processAlive(record.pid))
      continue;
    const status = await read(record.port);
    if (status) {
      if (status.pid !== record.pid || status.port !== record.port)
        continue;
      found.push(status);
      continue;
    }
    const lockName = `serve-${record.port}.lock`;
    const lock = parseServeLock(lockName, readJsonFile(path.join(dir, lockName)));
    if (!lock || lock.pid !== record.pid || !lock.model.startsWith("omlx/"))
      continue;
    found.push({ pid: record.pid, port: record.port, model: lock.model, startedAt: recordTime(dir, lockName), serving: false });
  }
  return found;
};
var pickSplash = (list) => {
  if (list.length === 0)
    return null;
  const serving = list.filter((status) => status.serving);
  const pool = serving.length > 0 ? serving : list;
  return pool.reduce((best, status) => status.startedAt > best.startedAt ? status : best, pool[0]);
};
var model = null;
var modelNextAt = 0;
var modelBusy = false;
var sampleModel = async () => {
  if (modelBusy)
    return;
  modelBusy = true;
  try {
    const picked = pickSplash(await discoverSplash());
    if (picked) {
      const { name, quant } = splitModelName(picked.model);
      model = { name, quant, id: picked.model, at: Date.now() };
    } else if (model && Date.now() - model.at > MODEL_GIVE_UP_MS) {
      model = null;
    }
  } finally {
    modelBusy = false;
  }
};
var noteDemand = (now) => {
  demandAt = now;
  if (!mac || now - mac.at >= MAC_EVERY_MS)
    sampleMac();
  if (now - modelNextAt >= MODEL_EVERY_MS) {
    modelNextAt = now;
    sampleModel();
  }
  pollComfy(now);
};
var gaugeWire = (sessionIds, now) => {
  const job = render ? { ...render } : null;
  if (job && job.state === "running" && runningId) {
    const step = steps.get(runningId);
    job.step = step && now - step.at < STEP_FRESH_MS ? step : null;
  }
  return { macSupported: process.platform === "darwin", mac, prompt: promptFor(sessionIds, now), render: job, model };
};
var idleTimer = setInterval(() => {
  if (!wanted(Date.now())) {
    closeSocket();
    comfyNextAt = 0;
  }
}, DEMAND_MS);
idleTimer.unref?.();

// shared/meter-book.js
var PRICE_BOOK = {
  checkedAt: "2026-12-28",
  currency: "USD",
  version: 1,
  aliases: { providers: { "antigravity-acp": "google", "claude-agent": "anthropic", "minimax-coding-plan": "minimax", "minimax-cn-coding-plan": "minimax-cn", "zai-coding-plan": "zai", "command-code": "commandcode", commandcode: "commandcode", deepseek: "deepseek", google: "google", openai: "openai", opencode: "opencode", "opencode-go": "opencode-go" }, models: { "claude-agent": { fable: "claude-fable-5-2", haiku: "claude-haiku-5-5", opus: "claude-opus-5-6", sonnet: "claude-sonnet-5-6" } }, labs: { commandcode: { "claude-": "anthropic", "gpt-": "openai" } } },
  providers: {
    anthropic: { name: "Anthropic", source: "Anthropic list", models: {
      "claude-fable-5": { cost: { cacheRead: 1, cacheWrite: 12.5, input: 10, output: 50 }, name: "Claude Fable 5", tiers: [], release: "2026-06-07" },
      "claude-fable-5-1": { cost: { cacheRead: 0.25, cacheWrite: 12.5, input: 10, output: 50 }, name: "Claude Fable 5.1", tiers: [], release: "2026-09-01" },
      "claude-fable-5-2": { cost: { cacheRead: 0.2, cacheWrite: 10, input: 8, output: 40 }, name: "Claude Fable 5.2", tiers: [], release: "2026-11-09" },
      "claude-haiku-4-5": { cost: { cacheRead: 0.1, cacheWrite: 1.25, input: 1, output: 5 }, name: "Claude Haiku 4.5 (latest)", tiers: [], release: "2025-10-15" },
      "claude-haiku-4-5-20251001": { cost: { cacheRead: 0.1, cacheWrite: 1.25, input: 1, output: 5 }, name: "Claude Haiku 4.5", tiers: [], release: "2025-10-15" },
      "claude-haiku-5-5": { cost: { cacheRead: 0.01, cacheWrite: 0.125, input: 0.1, output: 0.5 }, name: "Claude Haiku 5.5", tiers: [{ cost: { cacheRead: 0.05, cacheWrite: 0.625, input: 0.5, output: 2.5 }, minContext: 1e5 }], release: "2026-10-07" },
      "claude-opus-4-5": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 25 }, name: "Claude Opus 4.5 (latest)", tiers: [], release: "2025-11-24" },
      "claude-opus-4-5-20251101": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 25 }, name: "Claude Opus 4.5", tiers: [], release: "2025-11-24" },
      "claude-opus-4-6": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 25 }, name: "Claude Opus 4.6", tiers: [], release: "2026-02-04" },
      "claude-opus-4-7": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 25 }, name: "Claude Opus 4.7", tiers: [], release: "2026-04-14" },
      "claude-opus-4-8": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 25 }, name: "Claude Opus 4.8", tiers: [], release: "2026-05-28" },
      "claude-opus-5": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 25 }, name: "Claude Opus 5", tiers: [], release: "2026-07-24" },
      "claude-opus-5-5": { cost: { cacheRead: 0.2, cacheWrite: 5, input: 4, output: 20 }, name: "Claude Opus 5.5", tiers: [], release: "2026-09-22" },
      "claude-opus-5-6": { cost: { cacheRead: 0.2, cacheWrite: 5, input: 4, output: 20 }, name: "Claude Opus 5.6", tiers: [], release: "2026-12-21" },
      "claude-sonnet-4-6": { cost: { cacheRead: 0.3, cacheWrite: 3.75, input: 3, output: 15 }, name: "Claude Sonnet 4.6", tiers: [], release: "2026-02-17" },
      "claude-sonnet-5": { cost: { cacheRead: 0.2, cacheWrite: 2.5, input: 2, output: 10 }, name: "Claude Sonnet 5", tiers: [], release: "2026-06-29" },
      "claude-sonnet-5-5": { cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 10 }, name: "Claude Sonnet 5.5", tiers: [], release: "2026-09-28" },
      "claude-sonnet-5-6": { cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 10 }, name: "Claude Sonnet 5.6", tiers: [], release: "2026-12-21" }
    } },
    openai: { name: "OpenAI", source: "OpenAI list", models: {
      "gpt-4.1": { cost: { cacheRead: 0.5, cacheWrite: 2, input: 2, output: 8 }, name: "GPT-4.1", tiers: [], release: "2025-04-14" },
      "gpt-4.1-mini": { cost: { cacheRead: 0.1, cacheWrite: 0.4, input: 0.4, output: 1.6 }, name: "GPT-4.1 mini", tiers: [], release: "2025-04-14" },
      "gpt-4o": { cost: { cacheRead: 1.25, cacheWrite: 2.5, input: 2.5, output: 10 }, name: "GPT-4o", tiers: [], release: "2024-05-13" },
      "gpt-4o-2024-08-06": { cost: { cacheRead: 1.25, cacheWrite: 2.5, input: 2.5, output: 10 }, name: "GPT-4o (2024-08-06)", tiers: [], release: "2024-08-06" },
      "gpt-4o-2024-11-20": { cost: { cacheRead: 1.25, cacheWrite: 2.5, input: 2.5, output: 10 }, name: "GPT-4o (2024-11-20)", tiers: [], release: "2024-11-20" },
      "gpt-4o-mini": { cost: { cacheRead: 0.075, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "GPT-4o mini", tiers: [], release: "2024-07-18" },
      "gpt-5.1": { cost: { cacheRead: 0.125, cacheWrite: 1.25, input: 1.25, output: 10 }, name: "GPT-5.1", tiers: [], release: "2025-11-13" },
      "gpt-5.2": { cost: { cacheRead: 0.175, cacheWrite: 1.75, input: 1.75, output: 14 }, name: "GPT-5.2", tiers: [], release: "2025-12-11" },
      "gpt-5.2-pro": { cost: { cacheRead: 21, cacheWrite: 21, input: 21, output: 168 }, name: "GPT-5.2 Pro", tiers: [], release: "2025-12-11" },
      "gpt-5.3-codex": { cost: { cacheRead: 0.175, cacheWrite: 1.75, input: 1.75, output: 14 }, name: "GPT-5.3 Codex", tiers: [], release: "2026-02-05" },
      "gpt-5.4": { cost: { cacheRead: 0.25, cacheWrite: 2.5, input: 2.5, output: 15 }, name: "GPT-5.4", tiers: [{ cost: { cacheRead: 0.5, cacheWrite: 5, input: 5, output: 22.5 }, minContext: 272000 }], release: "2026-03-05" },
      "gpt-5.4-mini": { cost: { cacheRead: 0.075, cacheWrite: 0.75, input: 0.75, output: 4.5 }, name: "GPT-5.4 mini", tiers: [], release: "2026-03-17" },
      "gpt-5.4-nano": { cost: { cacheRead: 0.02, cacheWrite: 0.2, input: 0.2, output: 1.25 }, name: "GPT-5.4 nano", tiers: [], release: "2026-03-17" },
      "gpt-5.4-pro": { cost: { cacheRead: 30, cacheWrite: 30, input: 30, output: 180 }, name: "GPT-5.4 Pro", tiers: [{ cost: { cacheRead: 60, cacheWrite: 60, input: 60, output: 270 }, minContext: 272000 }], release: "2026-03-05" },
      "gpt-5.5": { cost: { cacheRead: 0.5, cacheWrite: 5, input: 5, output: 30 }, name: "GPT-5.5", tiers: [{ cost: { cacheRead: 1, cacheWrite: 10, input: 10, output: 45 }, minContext: 272000 }], release: "2026-04-23" },
      "gpt-5.5-pro": { cost: { cacheRead: 30, cacheWrite: 30, input: 30, output: 180 }, name: "GPT-5.5 Pro", tiers: [{ cost: { cacheRead: 60, cacheWrite: 60, input: 60, output: 270 }, minContext: 272000 }], release: "2026-04-23" },
      "gpt-5.6": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 30 }, name: "GPT-5.6", tiers: [{ cost: { cacheRead: 1, cacheWrite: 12.5, input: 10, output: 45 }, minContext: 272000 }], release: "2026-07-09" },
      "gpt-5.6-luna": { cost: { cacheRead: 0.02, cacheWrite: 0.25, input: 0.2, output: 1.2 }, name: "GPT-5.6 Luna", tiers: [{ cost: { cacheRead: 0.04, cacheWrite: 0.5, input: 0.4, output: 1.8 }, minContext: 272000 }], release: "2026-07-09" },
      "gpt-5.6-sol": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 30 }, name: "GPT-5.6 Sol", tiers: [{ cost: { cacheRead: 1, cacheWrite: 12.5, input: 10, output: 45 }, minContext: 272000 }], release: "2026-07-09" },
      "gpt-5.6-terra": { cost: { cacheRead: 0.2, cacheWrite: 2.5, input: 2, output: 12 }, name: "GPT-5.6 Terra", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 5, input: 4, output: 18 }, minContext: 272000 }], release: "2026-07-09" },
      "gpt-6-astra": { cost: { cacheRead: 1, cacheWrite: 12.5, input: 10, output: 50 }, name: "GPT-6 Astra", tiers: [{ cost: { cacheRead: 2, cacheWrite: 25, input: 20, output: 75 }, minContext: 272000 }], release: "2026-09-04" },
      "gpt-6-astra-healthcare": { cost: { cacheRead: 1, cacheWrite: 10, input: 10, output: 50 }, name: "GPT-6 Astra Healthcare", tiers: [{ cost: { cacheRead: 2, cacheWrite: 20, input: 20, output: 75 }, minContext: 272000 }], release: "2026-11-24" },
      "gpt-6-luna": { cost: { cacheRead: 0.01, cacheWrite: 0.125, input: 0.1, output: 0.5 }, name: "GPT-6 Luna", tiers: [{ cost: { cacheRead: 0.02, cacheWrite: 0.25, input: 0.2, output: 0.75 }, minContext: 272000 }], release: "2026-09-22" },
      "gpt-6-luna-healthcare": { cost: { cacheRead: 0.01, cacheWrite: 0.125, input: 0.1, output: 0.5 }, name: "GPT-6 Luna Healthcare", tiers: [{ cost: { cacheRead: 0.02, cacheWrite: 0.25, input: 0.2, output: 0.75 }, minContext: 272000 }], release: "2026-12-11" },
      "gpt-6-sol": { cost: { cacheRead: 0.2, cacheWrite: 2.5, input: 2, output: 10 }, name: "GPT-6 Sol", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 5, input: 4, output: 15 }, minContext: 272000 }], release: "2026-09-22" },
      "gpt-6.1-sol": { cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 10 }, name: "GPT-6.1 Sol", tiers: [{ cost: { cacheRead: 0.2, cacheWrite: 5, input: 4, output: 15 }, minContext: 272000 }], release: "2026-09-29" },
      "gpt-6.1-sol-healthcare": { cost: { cacheRead: 0.1, cacheWrite: 2, input: 2, output: 10 }, name: "GPT-6.1 Sol Healthcare", tiers: [{ cost: { cacheRead: 0.2, cacheWrite: 4, input: 4, output: 15 }, minContext: 272000 }], release: "2026-11-24" },
      "gpt-6.1-terra": { cost: { cacheRead: 0.05, cacheWrite: 1.25, input: 1, output: 5 }, name: "GPT-6.1 Terra", tiers: [{ cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 7.5 }, minContext: 272000 }], release: "2026-10-26" },
      "gpt-6.1-terra-healthcare": { cost: { cacheRead: 0.05, cacheWrite: 1.25, input: 1, output: 5 }, name: "GPT-6.1 Terra Healthcare", tiers: [{ cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 7.5 }, minContext: 272000 }], release: "2026-12-11" },
      "gpt-6.2-astra": { cost: { cacheRead: 0.4, cacheWrite: 10, input: 8, output: 40 }, name: "GPT-6.2 Astra", tiers: [{ cost: { cacheRead: 0.8, cacheWrite: 20, input: 16, output: 60 }, minContext: 272000 }], release: "2026-11-17" },
      "gpt-6.2-astra-healthcare": { cost: { cacheRead: 0.4, cacheWrite: 10, input: 8, output: 40 }, name: "GPT-6.2 Astra Healthcare", tiers: [{ cost: { cacheRead: 0.8, cacheWrite: 20, input: 16, output: 60 }, minContext: 272000 }], release: "2026-11-24" },
      "gpt-6.2-sol": { cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 10 }, name: "GPT-6.2 Sol", tiers: [{ cost: { cacheRead: 0.2, cacheWrite: 5, input: 4, output: 15 }, minContext: 272000 }], release: "2026-11-17" },
      "gpt-6.2-sol-healthcare": { cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 10 }, name: "GPT-6.2 Sol Healthcare", tiers: [{ cost: { cacheRead: 0.2, cacheWrite: 5, input: 4, output: 15 }, minContext: 272000 }], release: "2026-11-24" },
      "gpt-6.3-astra": { cost: { cacheRead: 0.4, cacheWrite: 10, input: 8, output: 40 }, name: "GPT-6.3 Astra", tiers: [{ cost: { cacheRead: 0.8, cacheWrite: 20, input: 16, output: 60 }, minContext: 272000 }], release: "2026-12-11" },
      "gpt-6.3-astra-healthcare": { cost: { cacheRead: 0.4, cacheWrite: 10, input: 8, output: 40 }, name: "GPT-6.3 Astra Healthcare", tiers: [{ cost: { cacheRead: 0.8, cacheWrite: 20, input: 16, output: 60 }, minContext: 272000 }], release: "2026-12-11" },
      "gpt-daybreak-blue-latest": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 30 }, name: "Daybreak Blue", tiers: [{ cost: { cacheRead: 1, cacheWrite: 12.5, input: 10, output: 45 }, minContext: 272000 }], release: "2026-08-07" },
      "gpt-daybreak-red-latest": { cost: { cacheRead: 1.25, cacheWrite: 15.625, input: 12.5, output: 75 }, name: "Daybreak Red", tiers: [], release: "2026-08-07" },
      "text-embedding-3-large": { cost: { cacheRead: 0.13, cacheWrite: 0.13, input: 0.13, output: 0 }, name: "text-embedding-3-large", tiers: [], release: "2024-01-25" },
      "text-embedding-3-small": { cost: { cacheRead: 0.02, cacheWrite: 0.02, input: 0.02, output: 0 }, name: "text-embedding-3-small", tiers: [], release: "2024-01-25" },
      "text-embedding-ada-002": { cost: { cacheRead: 0.1, cacheWrite: 0.1, input: 0.1, output: 0 }, name: "text-embedding-ada-002", tiers: [], release: "2022-12-15" }
    } },
    google: { name: "Google", source: "Google list", models: {
      "deep-research-max-preview-04-2026": { cost: { cacheRead: 0.2, cacheWrite: 2, input: 2, output: 12 }, name: "Deep Research Max Preview (Apr-21-2026)", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 4, input: 4, output: 18 }, minContext: 200000 }], release: "2026-04-21" },
      "deep-research-preview-04-2026": { cost: { cacheRead: 0.2, cacheWrite: 2, input: 2, output: 12 }, name: "Deep Research Preview (Apr-21-2026)", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 4, input: 4, output: 18 }, minContext: 200000 }], release: "2026-04-21" },
      "gemini-2.5-flash": { cost: { cacheRead: 0.03, cacheWrite: 0.3, input: 0.3, output: 2.5 }, name: "Gemini 2.5 Flash", tiers: [], release: "2025-06-17" },
      "gemini-2.5-flash-image": { cost: { cacheRead: 0.3, cacheWrite: 0.3, input: 0.3, output: 2.5 }, name: "Nano Banana", tiers: [], release: "2025-10-02" },
      "gemini-2.5-flash-lite": { cost: { cacheRead: 0.01, cacheWrite: 0.1, input: 0.1, output: 0.4 }, name: "Gemini 2.5 Flash-Lite", tiers: [], release: "2025-07-22" },
      "gemini-2.5-flash-preview-tts": { cost: { cacheRead: 0.5, cacheWrite: 0.5, input: 0.5, output: 10 }, name: "Gemini 2.5 Flash Preview TTS", tiers: [], release: "2025-05-20" },
      "gemini-2.5-pro": { cost: { cacheRead: 0.15, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Gemini 2.5 Pro", tiers: [], release: "2025-06-17" },
      "gemini-2.5-pro-preview-tts": { cost: { cacheRead: 1, cacheWrite: 1, input: 1, output: 20 }, name: "Gemini 2.5 Pro Preview TTS", tiers: [], release: "2025-05-20" },
      "gemini-3-flash-preview": { cost: { cacheRead: 0.05, cacheWrite: 0.5, input: 0.5, output: 3 }, name: "Gemini 3 Flash Preview", tiers: [], release: "2025-12-17" },
      "gemini-3-pro-image": { cost: { cacheRead: 2, cacheWrite: 2, input: 2, output: 12 }, name: "Nano Banana Pro", tiers: [], release: "2026-05-28" },
      "gemini-3.1-flash-image": { cost: { cacheRead: 0.5, cacheWrite: 0.5, input: 0.5, output: 3 }, name: "Nano Banana 2", tiers: [], release: "2026-05-28" },
      "gemini-3.1-flash-lite": { cost: { cacheRead: 0.025, cacheWrite: 0.25, input: 0.25, output: 1.5 }, name: "Gemini 3.1 Flash Lite", tiers: [], release: "2026-05-07" },
      "gemini-3.1-flash-lite-image": { cost: { cacheRead: 0.25, cacheWrite: 0.25, input: 0.25, output: 1.5 }, name: "Nano Banana 2 Lite", tiers: [], release: "2026-06-30" },
      "gemini-3.1-flash-live-preview": { cost: { cacheRead: 0.75, cacheWrite: 0.75, input: 0.75, output: 4.5 }, name: "Gemini 3.1 Flash Live Preview", tiers: [], release: "2026-03-26" },
      "gemini-3.1-flash-tts-preview": { cost: { cacheRead: 1, cacheWrite: 1, input: 1, output: 20 }, name: "Gemini 3.1 Flash TTS Preview", tiers: [], release: "2026-04-15" },
      "gemini-3.1-pro-preview": { cost: { cacheRead: 0.2, cacheWrite: 2, input: 2, output: 12 }, name: "Gemini 3.1 Pro Preview", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 4, input: 4, output: 18 }, minContext: 200000 }], release: "2026-02-19" },
      "gemini-3.1-pro-preview-customtools": { cost: { cacheRead: 0.2, cacheWrite: 2, input: 2, output: 12 }, name: "Gemini 3.1 Pro Preview Custom Tools", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 4, input: 4, output: 18 }, minContext: 200000 }], release: "2026-02-19" },
      "gemini-3.5-flash": { cost: { cacheRead: 0.15, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Gemini 3.5 Flash", tiers: [], release: "2026-05-19" },
      "gemini-3.5-flash-lite": { cost: { cacheRead: 0.03, cacheWrite: 0.3, input: 0.3, output: 2.5 }, name: "Gemini 3.5 Flash Lite", tiers: [], release: "2026-07-21" },
      "gemini-3.5-live-translate-preview": { cost: { cacheRead: 3.5, cacheWrite: 3.5, input: 3.5, output: 21 }, name: "Gemini 3.5 Live Translate Preview", tiers: [], release: "2026-06-09" },
      "gemini-3.6-flash": { cost: { cacheRead: 0.15, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Gemini 3.6 Flash", tiers: [], release: "2026-07-21" },
      "gemini-3.7-flash": { cost: { cacheRead: 0.15, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Gemini 3.7 Flash", tiers: [], release: "2026-08-13" },
      "gemini-3.8-flash": { cost: { cacheRead: 0.15, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Gemini 3.8 Flash", tiers: [], release: "2026-09-02" },
      "gemini-4-argon": { cost: { cacheRead: 0.2, cacheWrite: 4, input: 4, output: 20 }, name: "Gemini 4 Argon", tiers: [], release: "2026-10-13" },
      "gemini-4-carbon": { cost: { cacheRead: 0.2, cacheWrite: 4, input: 4, output: 20 }, name: "Gemini 4 Carbon", tiers: [], release: "2026-11-10" },
      "gemini-4-hydrogen": { cost: { cacheRead: 0.075, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Gemini 4 Hydrogen", tiers: [], release: "2026-11-12" },
      "gemini-4-neon": { cost: { cacheRead: 0.15, cacheWrite: 3, input: 3, output: 15 }, name: "Gemini 4 Neon", tiers: [], release: "2026-11-18" },
      "gemini-embedding-001": { cost: { cacheRead: 0.15, cacheWrite: 0.15, input: 0.15, output: 0 }, name: "Gemini Embedding 001", tiers: [], release: "2025-07-14" },
      "gemini-embedding-2": { cost: { cacheRead: 0.2, cacheWrite: 0.2, input: 0.2, output: 0 }, name: "Gemini Embedding 2", tiers: [], release: "2026-04-22" },
      "gemini-flash-latest": { cost: { cacheRead: 0.15, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Gemini Flash Latest", tiers: [], release: "2026-09-02" },
      "gemini-flash-lite-latest": { cost: { cacheRead: 0.03, cacheWrite: 0.3, input: 0.3, output: 2.5 }, name: "Gemini Flash-Lite Latest", tiers: [], release: "2026-07-21" },
      "gemini-helium": { cost: { cacheRead: 0.075, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Gemini Helium", tiers: [], release: "2026-12-18" },
      "gemini-pro-latest": { cost: { cacheRead: 0.2, cacheWrite: 2, input: 2, output: 12 }, name: "Gemini Pro Latest", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 4, input: 4, output: 18 }, minContext: 200000 }], release: "2026-02-19" },
      "gemma-4-26b-a4b-it": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Gemma 4 26B A4B IT", tiers: [], release: "2026-04-02" },
      "gemma-4-31b-it": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Gemma 4 31B IT", tiers: [], release: "2026-04-02" }
    } },
    deepseek: { name: "DeepSeek", source: "DeepSeek list", models: {
      "deepseek-flash": { cost: { cacheRead: 0.003, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "DeepSeek V4.1 Flash 1214", tiers: [], release: "2026-12-14" },
      "deepseek-v4-flash": { cost: { cacheRead: 0.003, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "DeepSeek V4 Flash", tiers: [], release: "2026-12-14" },
      "deepseek-v4-flash-vision-exp": { cost: { cacheRead: 0.003, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "DeepSeek V4 Flash Vision Exp", tiers: [], release: "2026-12-14" },
      "deepseek-v4-pro": { cost: { cacheRead: 0.022, cacheWrite: 0.66, input: 0.66, output: 1.98 }, name: "DeepSeek V4 Pro", tiers: [], release: "2026-08-13" }
    } },
    minimax: { name: "MiniMax", source: "MiniMax list", models: {
      "DeepSeek-Flash": { cost: { cacheRead: 0.003, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "DeepSeek V4.1 Flash 1214", tiers: [], release: "2026-12-14" },
      "MiniMax-M2": { cost: { cacheRead: 0.3, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "MiniMax-M2", tiers: [], release: "2025-10-27" },
      "MiniMax-M2.1": { cost: { cacheRead: 0.03, cacheWrite: 0.375, input: 0.3, output: 1.2 }, name: "MiniMax-M2.1", tiers: [], release: "2025-12-23" },
      "MiniMax-M2.5": { cost: { cacheRead: 0.03, cacheWrite: 0.375, input: 0.3, output: 1.2 }, name: "MiniMax-M2.5", tiers: [], release: "2026-02-12" },
      "MiniMax-M2.5-highspeed": { cost: { cacheRead: 0.03, cacheWrite: 0.375, input: 0.6, output: 2.4 }, name: "MiniMax-M2.5-highspeed", tiers: [], release: "2026-02-13" },
      "MiniMax-M2.7": { cost: { cacheRead: 0.06, cacheWrite: 0.375, input: 0.3, output: 1.2 }, name: "MiniMax-M2.7", tiers: [], release: "2026-03-18" },
      "MiniMax-M2.7-highspeed": { cost: { cacheRead: 0.06, cacheWrite: 0.375, input: 0.6, output: 2.4 }, name: "MiniMax-M2.7-highspeed", tiers: [], release: "2026-03-18" },
      "MiniMax-M3": { cost: { cacheRead: 0.06, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "MiniMax-M3", tiers: [{ cost: { cacheRead: 0.12, cacheWrite: 0.6, input: 0.6, output: 2.4 }, minContext: 512000 }], release: "2026-06-01" },
      "MiniMax-M3.1-Flash": { cost: { cacheRead: 0.015, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "MiniMax-M3.1-Flash", tiers: [], release: "2026-10-19" },
      "MiniMax-M4": { cost: { cacheRead: 0.05, cacheWrite: 0.8, input: 0.8, output: 3.1 }, name: "MiniMax-M4", tiers: [], release: "2026-12-03" },
      "MiniMax-M4-Highspeed": { cost: { cacheRead: 0.1, cacheWrite: 1.6, input: 1.6, output: 6.2 }, name: "MiniMax-M4-Highspeed", tiers: [], release: "2026-12-14" }
    } },
    "minimax-cn": { name: "MiniMax CN", source: "MiniMax CN list", models: {
      "DeepSeek-Flash": { cost: { cacheRead: 0.003, cacheWrite: 0.1498, input: 0.1498, output: 0.5993 }, name: "DeepSeek V4.1 Flash 1214", tiers: [], release: "2026-12-14" },
      "MiniMax-M2": { cost: { cacheRead: 0.0314, cacheWrite: 0.3922, input: 0.3137, output: 1.2549 }, name: "MiniMax-M2", tiers: [], release: "2025-10-27" },
      "MiniMax-M2.1": { cost: { cacheRead: 0.0314, cacheWrite: 0.3922, input: 0.3137, output: 1.2549 }, name: "MiniMax-M2.1", tiers: [], release: "2025-12-23" },
      "MiniMax-M2.5": { cost: { cacheRead: 0.0314, cacheWrite: 0.3922, input: 0.3137, output: 1.2549 }, name: "MiniMax-M2.5", tiers: [], release: "2026-02-12" },
      "MiniMax-M2.5-highspeed": { cost: { cacheRead: 0.0314, cacheWrite: 0.3922, input: 0.6275, output: 2.5098 }, name: "MiniMax-M2.5-highspeed", tiers: [], release: "2026-02-13" },
      "MiniMax-M2.7": { cost: { cacheRead: 0.0627, cacheWrite: 0.3922, input: 0.3137, output: 1.2549 }, name: "MiniMax-M2.7", tiers: [], release: "2026-03-18" },
      "MiniMax-M2.7-highspeed": { cost: { cacheRead: 0.0627, cacheWrite: 0.3922, input: 0.6275, output: 2.5098 }, name: "MiniMax-M2.7-highspeed", tiers: [], release: "2026-03-18" },
      "MiniMax-M3": { cost: { cacheRead: 0.0627, cacheWrite: 0.3137, input: 0.3137, output: 1.2549 }, name: "MiniMax-M3", tiers: [{ cost: { cacheRead: 0.1255, cacheWrite: 0.6275, input: 0.6275, output: 2.5098 }, minContext: 512000 }], release: "2026-06-01" },
      "MiniMax-M3.1-Flash": { cost: { cacheRead: 0.0149, cacheWrite: 0.1494, input: 0.1494, output: 0.5976 }, name: "MiniMax-M3.1-Flash", tiers: [], release: "2026-10-19" },
      "MiniMax-M4": { cost: { cacheRead: 0.0449, cacheWrite: 0.7491, input: 0.7491, output: 2.9963 }, name: "MiniMax-M4", tiers: [], release: "2026-12-03" },
      "MiniMax-M4-Highspeed": { cost: { cacheRead: 0.0899, cacheWrite: 1.4981, input: 1.4981, output: 5.9925 }, name: "MiniMax-M4-Highspeed", tiers: [], release: "2026-12-14" }
    } },
    moonshotai: { name: "Moonshot AI", source: "Moonshot AI list", models: {
      "kimi-k2.6": { cost: { cacheRead: 0.16, cacheWrite: 0.95, input: 0.95, output: 4 }, name: "Kimi K2.6", tiers: [], release: "2026-04-20" },
      "kimi-k2.7-code": { cost: { cacheRead: 0.19, cacheWrite: 0.95, input: 0.95, output: 4 }, name: "Kimi K2.7 Code", tiers: [], release: "2026-06-12" },
      "kimi-k2.7-code-highspeed": { cost: { cacheRead: 0.38, cacheWrite: 1.9, input: 1.9, output: 8 }, name: "Kimi K2.7 Code HighSpeed", tiers: [], release: "2026-06-12" },
      "kimi-k3": { cost: { cacheRead: 0.3, cacheWrite: 3, input: 3, output: 15 }, name: "Kimi K3", tiers: [], release: "2026-07-16" },
      "kimi-k3.1-pro": { cost: { cacheRead: 0.2, cacheWrite: 2, input: 2, output: 10 }, name: "Kimi K3.1 Pro", tiers: [], release: "2026-10-23" },
      "kimi-k3.1-pro-highspeed": { cost: { cacheRead: 0.2, cacheWrite: 4, input: 4, output: 20 }, name: "Kimi K3.1 Pro Highspeed", tiers: [], release: "2026-10-23" },
      "kimi-k3.2-flash": { cost: { cacheRead: 0.006, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "Kimi K3.2 Flash", tiers: [], release: "2026-12-22" }
    } },
    "moonshotai-cn": { name: "Moonshot AI CN", source: "Moonshot AI CN list", models: {
      "kimi-k2.6": { cost: { cacheRead: 0.1643, cacheWrite: 0.9711, input: 0.9711, output: 4.0337 }, name: "Kimi K2.6", tiers: [], release: "2026-04-20" },
      "kimi-k2.7-code": { cost: { cacheRead: 0.1942, cacheWrite: 0.9711, input: 0.9711, output: 4.0337 }, name: "Kimi K2.7 Code", tiers: [], release: "2026-06-12" },
      "kimi-k2.7-code-highspeed": { cost: { cacheRead: 0.3884, cacheWrite: 1.9421, input: 1.9421, output: 8.0673 }, name: "Kimi K2.7 Code HighSpeed", tiers: [], release: "2026-06-12" },
      "kimi-k3": { cost: { cacheRead: 0.2988, cacheWrite: 2.9879, input: 2.9879, output: 14.9395 }, name: "Kimi K3", tiers: [], release: "2026-07-16" },
      "kimi-k3.1-pro": { cost: { cacheRead: 0.1944, cacheWrite: 1.9437, input: 1.9437, output: 10.1671 }, name: "Kimi K3.1 Pro", tiers: [], release: "2026-10-23" },
      "kimi-k3.1-pro-highspeed": { cost: { cacheRead: 0.1944, cacheWrite: 3.8874, input: 3.8874, output: 20.3342 }, name: "Kimi K3.1 Pro Highspeed", tiers: [], release: "2026-10-23" },
      "kimi-k3.2-flash": { cost: { cacheRead: 0.006, cacheWrite: 0.2991, input: 0.2991, output: 1.1966 }, name: "Kimi K3.2 Flash", tiers: [], release: "2026-12-22" }
    } },
    alibaba: { name: "Alibaba", source: "Alibaba list", models: {
      "ZHIPU/GLM-5.2": { cost: { cacheRead: 0.26, cacheWrite: 1.4, input: 1.4, output: 4.4 }, name: "GLM-5.2", tiers: [], release: "2026-06-16" },
      "ZHIPU/GLM-5.3": { cost: { cacheRead: 0.26, cacheWrite: 1.4, input: 1.4, output: 4.4 }, name: "GLM-5.3", tiers: [], release: "2026-08-14" },
      "deepseek-v4-flash-0731": { cost: { cacheRead: 0.044, cacheWrite: 0.44, input: 0.44, output: 1.32 }, name: "DeepSeek V4 Flash 0731", tiers: [], release: "2026-07-31" },
      "deepseek-v4.1-flash-1214": { cost: { cacheRead: 0.006, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "DeepSeek V4.1 Flash 1214", tiers: [], release: "2026-12-14" },
      "glm-5.2": { cost: { cacheRead: 0.28, cacheWrite: 0, input: 1.4, output: 4.4 }, name: "GLM-5.2", tiers: [], release: "2026-06-16" },
      "glm-5.2-fast-preview": { cost: { cacheRead: 0.56, cacheWrite: 2.8, input: 2.8, output: 8.8 }, name: "GLM-5.2 Fast Preview", tiers: [], release: "2026-06-16" },
      "glm-5.3-prime": { cost: { cacheRead: 0.56, cacheWrite: 2.8, input: 2.8, output: 8.8 }, name: "GLM-5.3 Prime", tiers: [], release: "2026-08-14" },
      "glm-5.4": { cost: { cacheRead: 0.28, cacheWrite: 1.4, input: 1.4, output: 4.4 }, name: "GLM-5.4", tiers: [], release: "2026-11-23" },
      "kimi-k3": { cost: { cacheRead: 0.3, cacheWrite: 3, input: 3, output: 15 }, name: "Kimi K3", tiers: [], release: "2026-07-16" },
      "kimi-k3.1-pro": { cost: { cacheRead: 0.184, cacheWrite: 1.837, input: 1.837, output: 9.611 }, name: "Kimi K3.1 Pro", tiers: [], release: "2026-10-23" },
      "kimi-k3.1-pro-prime": { cost: { cacheRead: 0.2, cacheWrite: 4, input: 4, output: 20 }, name: "Kimi K3.1 Pro Prime", tiers: [], release: "2026-10-23" },
      "kimi/kimi-k3": { cost: { cacheRead: 0.3, cacheWrite: 3, input: 3, output: 15 }, name: "Kimi K3", tiers: [], release: "2026-07-16" },
      "mindlab/macaron-v1-tall": { cost: { cacheRead: 0.08, cacheWrite: 0.08, input: 0.45, output: 2.6 }, name: "Macaron V1 Tall", tiers: [], release: "2026-07-21" },
      "mindlab/macaron-v1.1-coding-venti": { cost: { cacheRead: 0.22, cacheWrite: 0.22, input: 1.19, output: 3.74 }, name: "Macaron V1.1 Coding Venti", tiers: [], release: "2026-09-22" },
      "mindlab/macaron-v1.1-venti": { cost: { cacheRead: 0.22, cacheWrite: 0.22, input: 1.19, output: 3.74 }, name: "Macaron V1.1 Venti", tiers: [], release: "2026-09-22" },
      "mindlab/macaron-v1.1-venti-max": { cost: { cacheRead: 0.2, cacheWrite: 4, input: 4, output: 20 }, name: "Macaron V1.1 Venti Max", tiers: [], release: "2026-09-22" },
      "mindlab/macaron-v1.1-venti-pro": { cost: { cacheRead: 0.1, cacheWrite: 0.1, input: 2, output: 10 }, name: "Macaron V1.1 Venti Pro", tiers: [], release: "2026-09-22" },
      "mindlab/macaron-v1.1-venti-ultra": { cost: { cacheRead: 0.2, cacheWrite: 4, input: 4, output: 20 }, name: "Macaron V1.1 Venti Ultra", tiers: [], release: "2026-09-22" },
      "qwen-flash": { cost: { cacheRead: 0.01, cacheWrite: 0.0625, input: 0.05, output: 0.4 }, name: "Qwen Flash", tiers: [{ cost: { cacheRead: 0.05, cacheWrite: 0.3125, input: 0.25, output: 2 }, minContext: 256000 }], release: "2025-07-28" },
      "qwen-flash-character": { cost: { cacheRead: 0.01, cacheWrite: 0.05, input: 0.05, output: 0.4 }, name: "Qwen Flash Character", tiers: [], release: "2026-01-13" },
      "qwen-max": { cost: { cacheRead: 0.32, cacheWrite: 1.6, input: 1.6, output: 6.4 }, name: "Qwen Max", tiers: [], release: "2024-04-03" },
      "qwen-mt-flash": { cost: { cacheRead: 0.16, cacheWrite: 0.16, input: 0.16, output: 0.49 }, name: "Qwen-MT Flash", tiers: [], release: "2025-11-11" },
      "qwen-mt-lite": { cost: { cacheRead: 0.12, cacheWrite: 0.12, input: 0.12, output: 0.36 }, name: "Qwen-MT Lite", tiers: [], release: "2025-11-19" },
      "qwen-mt-plus": { cost: { cacheRead: 2.46, cacheWrite: 2.46, input: 2.46, output: 7.37 }, name: "Qwen-MT Plus", tiers: [], release: "2025-01" },
      "qwen-plus": { cost: { cacheRead: 0.08, cacheWrite: 0.5, input: 0.4, output: 1.2 }, name: "Qwen Plus", tiers: [{ cost: { cacheRead: 0.24, cacheWrite: 1.5, input: 1.2, output: 3.6 }, minContext: 256000 }], release: "2024-01-25" },
      "qwen-plus-character": { cost: { cacheRead: 0.1, cacheWrite: 0.5, input: 0.5, output: 1.4 }, name: "Qwen Plus Character", tiers: [], release: "2026-01-30" },
      "qwen-plus-character-ja": { cost: { cacheRead: 0.1, cacheWrite: 0.5, input: 0.5, output: 1.4 }, name: "Qwen Plus Character (Japanese)", tiers: [], release: "2024-01" },
      "qwen-vl-ocr": { cost: { cacheRead: 0.07, cacheWrite: 0.07, input: 0.07, output: 0.16 }, name: "Qwen-VL OCR", tiers: [], release: "2024-10-28" },
      "qwen3-coder-flash": { cost: { cacheRead: 0.06, cacheWrite: 0.375, input: 0.3, output: 1.5 }, name: "Qwen3 Coder Flash", tiers: [{ cost: { cacheRead: 0.1, cacheWrite: 0.625, input: 0.5, output: 2.5 }, minContext: 32000 }, { cost: { cacheRead: 0.16, cacheWrite: 1, input: 0.8, output: 4 }, minContext: 128000 }, { cost: { cacheRead: 0.32, cacheWrite: 2, input: 1.6, output: 9.6 }, minContext: 256000 }], release: "2025-07-28" },
      "qwen3-omni-flash": { cost: { cacheRead: 0.43, cacheWrite: 0.43, input: 0.43, output: 1.66 }, name: "Qwen3-Omni Flash", tiers: [], release: "2025-09-15" },
      "qwen3-vl-30b-a3b": { cost: { cacheRead: 0.2, cacheWrite: 0.2, input: 0.2, output: 0.8 }, name: "Qwen3-VL 30B-A3B", tiers: [], release: "2025-04" },
      "qwen3-vl-plus": { cost: { cacheRead: 0.04, cacheWrite: 0.25, input: 0.2, output: 1.6 }, name: "Qwen3-VL Plus", tiers: [{ cost: { cacheRead: 0.06, cacheWrite: 0.375, input: 0.3, output: 2.4 }, minContext: 32000 }, { cost: { cacheRead: 0.12, cacheWrite: 0.75, input: 0.6, output: 4.8 }, minContext: 128000 }], release: "2025-09-23" },
      "qwen3.5-122b-a10b": { cost: { cacheRead: 0.4, cacheWrite: 0.4, input: 0.4, output: 3.2 }, name: "Qwen3.5 122B-A10B", tiers: [], release: "2026-02-23" },
      "qwen3.5-27b": { cost: { cacheRead: 0.3, cacheWrite: 0.3, input: 0.3, output: 2.4 }, name: "Qwen3.5 27B", tiers: [], release: "2026-02-23" },
      "qwen3.5-35b-a3b": { cost: { cacheRead: 0.25, cacheWrite: 0.25, input: 0.25, output: 2 }, name: "Qwen3.5 35B-A3B", tiers: [], release: "2026-02-23" },
      "qwen3.5-397b-a17b": { cost: { cacheRead: 0.6, cacheWrite: 0.6, input: 0.6, output: 3.6 }, name: "Qwen3.5 397B-A17B", tiers: [], release: "2026-02-15" },
      "qwen3.5-flash": { cost: { cacheRead: 0.01, cacheWrite: 0.125, input: 0.1, output: 0.4 }, name: "Qwen3.5 Flash", tiers: [], release: "2026-02-23" },
      "qwen3.5-omni-flash": { cost: { cacheRead: 0.4, cacheWrite: 0.4, input: 0.4, output: 2.2 }, name: "Qwen3.5 Omni Flash", tiers: [], release: "2026-03-30" },
      "qwen3.5-omni-plus": { cost: { cacheRead: 1.4, cacheWrite: 1.4, input: 1.4, output: 8.3 }, name: "Qwen3.5 Omni Plus", tiers: [], release: "2026-03-30" },
      "qwen3.5-plus": { cost: { cacheRead: 0.4, cacheWrite: 0.5, input: 0.4, output: 2.4 }, name: "Qwen3.5 Plus", tiers: [{ cost: { cacheRead: 0.5, cacheWrite: 0.625, input: 0.5, output: 3 }, minContext: 256000 }], release: "2026-02-16" },
      "qwen3.6-27b": { cost: { cacheRead: 0.6, cacheWrite: 0.6, input: 0.6, output: 3.6 }, name: "Qwen3.6 27B", tiers: [], release: "2026-04-22" },
      "qwen3.6-35b-a3b": { cost: { cacheRead: 0.375, cacheWrite: 0.375, input: 0.375, output: 2.25 }, name: "Qwen3.6 35B-A3B", tiers: [], release: "2026-04-17" },
      "qwen3.6-flash": { cost: { cacheRead: 0.025, cacheWrite: 0.3125, input: 0.25, output: 1.5 }, name: "Qwen3.6 Flash", tiers: [{ cost: { cacheRead: 0.1, cacheWrite: 1.25, input: 1, output: 4 }, minContext: 256000 }], release: "2026-04-27" },
      "qwen3.6-plus": { cost: { cacheRead: 0.05, cacheWrite: 0.625, input: 0.5, output: 3 }, name: "Qwen3.6 Plus", tiers: [{ cost: { cacheRead: 0.2, cacheWrite: 2.5, input: 2, output: 6 }, minContext: 256000 }], release: "2026-04-02" },
      "qwen3.7-flash": { cost: { cacheRead: 0.006, cacheWrite: 0.0375, input: 0.03, output: 0.13 }, name: "Qwen3.7 Flash", tiers: [{ cost: { cacheRead: 0.02, cacheWrite: 0.125, input: 0.1, output: 0.4 }, minContext: 32000 }, { cost: { cacheRead: 0.04, cacheWrite: 0.25, input: 0.2, output: 0.8 }, minContext: 256000 }], release: "2026-07-15" },
      "qwen3.7-max": { cost: { cacheRead: 0.5, cacheWrite: 3.125, input: 2.5, output: 7.5 }, name: "Qwen3.7 Max", tiers: [], release: "2026-05-21" },
      "qwen3.7-plus": { cost: { cacheRead: 0.056, cacheWrite: 0.344, input: 0.276, output: 1.101 }, name: "Qwen3.7 Plus", tiers: [{ cost: { cacheRead: 0.166, cacheWrite: 1.032, input: 0.826, output: 3.301 }, minContext: 256000 }], release: "2026-06-02" },
      "qwen3.8-flash": { cost: { cacheRead: 0.014, cacheWrite: 0.177, input: 0.113, output: 0.382 }, name: "Qwen3.8 Flash", tiers: [], release: "2026-08-26" },
      "qwen3.8-max": { cost: { cacheRead: 0.25, cacheWrite: 2.5, input: 2, output: 6 }, name: "Qwen3.8 Max", tiers: [], release: "2026-08-03" },
      "qwen3.8-omni-flash": { cost: { cacheRead: 0.016, cacheWrite: 0.15, input: 0.15, output: 0.47 }, name: "Qwen3.8 Omni Flash", tiers: [], release: "2026-09-17" },
      "qwen4-35b-a3b": { cost: { cacheRead: 0.003, cacheWrite: 0.075, input: 0.06, output: 0.36 }, name: "Qwen4 35B-A3B", tiers: [], release: "2026-12-04" },
      "qwen4-max": { cost: { cacheRead: 0.071, cacheWrite: 1.767, input: 1.413, output: 4.24 }, name: "Qwen4 Max", tiers: [], release: "2026-11-16" }
    } },
    "alibaba-cn": { name: "Alibaba CN", source: "Alibaba CN list", models: {
      "MiniMax-M2.5": { cost: { cacheRead: 0.3, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "MiniMax-M2.5", tiers: [], release: "2026-02-12" },
      "MiniMax/MiniMax-M2.1": { cost: { cacheRead: 0.031461, cacheWrite: 0.314607, input: 0.314607, output: 1.258428 }, name: "MiniMax-M2.1", tiers: [], release: "2025-12-23" },
      "MiniMax/MiniMax-M2.7": { cost: { cacheRead: 0.063026, cacheWrite: 0.31513, input: 0.31513, output: 1.260521 }, name: "MiniMax-M2.7", tiers: [], release: "2026-03-18" },
      "MiniMax/MiniMax-M3": { cost: { cacheRead: 0.125148, cacheWrite: 0.62574, input: 0.62574, output: 2.502961 }, name: "MiniMax-M3", tiers: [], release: "2026-06-01" },
      "MiniMax/MiniMax-M3.1-Flash": { cost: { cacheRead: 0.014981, cacheWrite: 0.149813, input: 0.149813, output: 0.599252 }, name: "MiniMax-M3.1-Flash", tiers: [], release: "2026-10-19" },
      "MiniMax/MiniMax-M4": { cost: { cacheRead: 0.044906, cacheWrite: 0.748432, input: 0.748432, output: 2.99373 }, name: "MiniMax-M4", tiers: [], release: "2026-12-03" },
      "ZHIPU/GLM-5.3": { cost: { cacheRead: 0.299373, cacheWrite: 1.197492, input: 1.197492, output: 4.191221 }, name: "GLM-5.3", tiers: [], release: "2026-08-14" },
      "ZHIPU/GLM-5.3-Flash": { cost: { cacheRead: 0.034457, cacheWrite: 0.11985, input: 0.11985, output: 0.419476 }, name: "GLM-5.3-Flash", tiers: [], release: "2026-08-26" },
      "ZHIPU/GLM-5.3-FlashX": { cost: { cacheRead: 0.085321, cacheWrite: 0.299373, input: 0.299373, output: 1.047805 }, name: "GLM-5.3-FlashX", tiers: [], release: "2026-09-18" },
      "ZHIPU/GLM-5.4": { cost: { cacheRead: 0.299694, cacheWrite: 1.198775, input: 1.198775, output: 4.195713 }, name: "GLM-5.4", tiers: [], release: "2026-11-23" },
      "antdigital/Ling-3.1-flash": { cost: { cacheRead: 0.015006, cacheWrite: 0.075031, input: 0.075031, output: 0.225093 }, name: "Ling 3.1 Flash", tiers: [], release: "2026-09-29" },
      "antdigital/ling-3.2-air": { cost: { cacheRead: 0.014957, cacheWrite: 0.074786, input: 0.074786, output: 0.224359 }, name: "Ling 3.2 Air", tiers: [], release: "2026-11-24" },
      "deepseek-v4-flash-0731": { cost: { cacheRead: 0.044915, cacheWrite: 0.449149, input: 0.449149, output: 1.347447 }, name: "DeepSeek V4 Flash 0731", tiers: [], release: "2026-07-31" },
      "deepseek-v4-pro": { cost: { cacheRead: 1.65, cacheWrite: 1.65, input: 1.65, output: 3.301 }, name: "DeepSeek V4 Pro", tiers: [], release: "2026-04-24" },
      "deepseek-v4.1-flash": { cost: { cacheRead: 0.005951, cacheWrite: 0.29754, input: 0.29754, output: 1.19015 }, name: "DeepSeek V4.1 Flash", tiers: [], release: "2026-12-14" },
      "deepseek-v4.1-flash-1214": { cost: { cacheRead: 0.005969, cacheWrite: 0.298429, input: 0.298429, output: 1.193717 }, name: "DeepSeek V4.1 Flash 1214", tiers: [], release: "2026-12-14" },
      "glm-5": { cost: { cacheRead: 0.573, cacheWrite: 0.573, input: 0.573, output: 2.58 }, name: "GLM-5", tiers: [{ cost: { cacheRead: 0.86, cacheWrite: 0.86, input: 0.86, output: 3.154 }, minContext: 32000 }], release: "2026-02-12" },
      "glm-5.1": { cost: { cacheRead: 0.165, cacheWrite: 1.03125, input: 0.825, output: 3.301 }, name: "GLM-5.1", tiers: [{ cost: { cacheRead: 0.22, cacheWrite: 1.375, input: 1.1, output: 3.851 }, minContext: 32000 }], release: "2026-04-07" },
      "glm-5.2": { cost: { cacheRead: 0.275, cacheWrite: 0, input: 1.1, output: 3.851 }, name: "GLM-5.2", tiers: [], release: "2026-06-16" },
      "glm-5.2-fast-preview": { cost: { cacheRead: 0.55, cacheWrite: 2.2, input: 2.2, output: 7.702 }, name: "GLM-5.2 Fast Preview", tiers: [], release: "2026-06-16" },
      "glm-5.3": { cost: { cacheRead: 0.275, cacheWrite: 0, input: 1.1, output: 3.851 }, name: "GLM-5.3", tiers: [], release: "2026-08-14" },
      "glm-5.3-prime": { cost: { cacheRead: 2.395461, cacheWrite: 2.395461, input: 2.395461, output: 8.384113 }, name: "GLM-5.3 Prime", tiers: [], release: "2026-08-14" },
      "glm-5.4": { cost: { cacheRead: 0.29918, cacheWrite: 1.19672, input: 1.19672, output: 4.188521 }, name: "GLM-5.4", tiers: [], release: "2026-11-23" },
      "kimi-k2.5": { cost: { cacheRead: 0.1148, cacheWrite: 0.7175, input: 0.574, output: 3.011 }, name: "Kimi K2.5", tiers: [], release: "2026-01-27" },
      "kimi-k2.6": { cost: { cacheRead: 0.1858, cacheWrite: 1.16125, input: 0.929, output: 3.858 }, name: "Kimi K2.6", tiers: [], release: "2026-04-20" },
      "kimi-k3": { cost: { cacheRead: 0.283, cacheWrite: 2.827, input: 2.827, output: 14.133 }, name: "Kimi K3", tiers: [], release: "2026-07-16" },
      "kimi-k3.1-pro": { cost: { cacheRead: 0.194631, cacheWrite: 1.946312, input: 1.946312, output: 10.180709 }, name: "Kimi K3.1 Pro", tiers: [], release: "2026-10-23" },
      "kimi-k3.1-pro-prime": { cost: { cacheRead: 0.194631, cacheWrite: 3.892624, input: 3.892624, output: 20.361418 }, name: "Kimi K3.1 Pro Prime", tiers: [], release: "2026-10-23" },
      "kimi/kimi-k3": { cost: { cacheRead: 0.299373, cacheWrite: 2.99373, input: 2.99373, output: 14.968648 }, name: "Kimi K3", tiers: [], release: "2026-07-16" },
      "kimi/kimi-k3.1-pro": { cost: { cacheRead: 0.194592, cacheWrite: 1.945924, input: 1.945924, output: 10.178681 }, name: "Kimi K3.1 Pro", tiers: [], release: "2026-10-23" },
      "kimi/kimi-k3.1-pro-highspeed": { cost: { cacheRead: 0.194757, cacheWrite: 3.895136, input: 3.895136, output: 20.374556 }, name: "Kimi K3.1 Pro Highspeed", tiers: [], release: "2026-10-23" },
      "qwen-deep-research": { cost: { cacheRead: 7.742, cacheWrite: 7.742, input: 7.742, output: 23.367 }, name: "Qwen Deep Research", tiers: [], release: "2024-01" },
      "qwen-doc-turbo": { cost: { cacheRead: 0.087, cacheWrite: 0.087, input: 0.087, output: 0.144 }, name: "Qwen Doc Turbo", tiers: [], release: "2024-01" },
      "qwen-flash": { cost: { cacheRead: 0.0044, cacheWrite: 0.0275, input: 0.022, output: 0.216 }, name: "Qwen Flash", tiers: [{ cost: { cacheRead: 0.0174, cacheWrite: 0.10875, input: 0.087, output: 0.861 }, minContext: 128000 }, { cost: { cacheRead: 0.0346, cacheWrite: 0.21625, input: 0.173, output: 1.721 }, minContext: 256000 }], release: "2025-07-28" },
      "qwen-long": { cost: { cacheRead: 0.072, cacheWrite: 0.072, input: 0.072, output: 0.287 }, name: "Qwen Long", tiers: [], release: "2025-01-25" },
      "qwen-max": { cost: { cacheRead: 0.345, cacheWrite: 0.345, input: 0.345, output: 1.377 }, name: "Qwen Max", tiers: [], release: "2024-04-03" },
      "qwen-mt-plus": { cost: { cacheRead: 0.259, cacheWrite: 0.259, input: 0.259, output: 0.775 }, name: "Qwen MT Plus", tiers: [], release: "2025-07-24" },
      "qwen-plus": { cost: { cacheRead: 0.023, cacheWrite: 0.144, input: 0.115, output: 0.287 }, name: "Qwen Plus", tiers: [{ cost: { cacheRead: 0.069, cacheWrite: 0.43125, input: 0.345, output: 2.868 }, minContext: 128000 }, { cost: { cacheRead: 0.1378, cacheWrite: 0.86125, input: 0.689, output: 6.881 }, minContext: 256000 }], release: "2024-01-25" },
      "qwen-plus-character": { cost: { cacheRead: 0.023, cacheWrite: 0.144, input: 0.115, output: 0.287 }, name: "Qwen Plus Character", tiers: [], release: "2024-01" },
      "qwen-vl-ocr": { cost: { cacheRead: 0.043, cacheWrite: 0.043, input: 0.043, output: 0.072 }, name: "Qwen-VL OCR", tiers: [], release: "2024-10-28" },
      "qwen3-coder-flash": { cost: { cacheRead: 0.0288, cacheWrite: 0.18, input: 0.144, output: 0.574 }, name: "Qwen3 Coder Flash", tiers: [{ cost: { cacheRead: 0.0432, cacheWrite: 0.27, input: 0.216, output: 0.861 }, minContext: 32000 }, { cost: { cacheRead: 0.0718, cacheWrite: 0.44875, input: 0.359, output: 1.434 }, minContext: 128000 }, { cost: { cacheRead: 0.1434, cacheWrite: 0.89625, input: 0.717, output: 3.584 }, minContext: 256000 }], release: "2025-07-28" },
      "qwen3-omni-flash": { cost: { cacheRead: 0.258, cacheWrite: 0.258, input: 0.258, output: 0.989 }, name: "Qwen3-Omni Flash", tiers: [], release: "2025-09-15" },
      "qwen3-vl-plus": { cost: { cacheRead: 0.028671, cacheWrite: 0.179191, input: 0.143353, output: 1.433525 }, name: "Qwen3-VL Plus", tiers: [{ cost: { cacheRead: 0.043, cacheWrite: 0.26875, input: 0.215, output: 2.15 }, minContext: 32000 }, { cost: { cacheRead: 0.086, cacheWrite: 0.5375, input: 0.43, output: 4.301 }, minContext: 128000 }], release: "2025-09-23" },
      "qwen3.5-122b-a10b": { cost: { cacheRead: 0.119773, cacheWrite: 0.119773, input: 0.119773, output: 0.958184 }, name: "Qwen3.5 122B-A10B", tiers: [{ cost: { cacheRead: 0.299433, cacheWrite: 0.299433, input: 0.299433, output: 2.395461 }, minContext: 128000 }], release: "2026-02-23" },
      "qwen3.5-27b": { cost: { cacheRead: 0.08983, cacheWrite: 0.08983, input: 0.08983, output: 0.718638 }, name: "Qwen3.5 27B", tiers: [{ cost: { cacheRead: 0.269489, cacheWrite: 0.269489, input: 0.269489, output: 2.155915 }, minContext: 128000 }], release: "2026-02-23" },
      "qwen3.5-35b-a3b": { cost: { cacheRead: 0.059887, cacheWrite: 0.059887, input: 0.059887, output: 0.479092 }, name: "Qwen3.5 35B-A3B", tiers: [{ cost: { cacheRead: 0.239546, cacheWrite: 0.239546, input: 0.239546, output: 1.916369 }, minContext: 128000 }], release: "2026-02-23" },
      "qwen3.5-397b-a17b": { cost: { cacheRead: 0.172, cacheWrite: 0.172, input: 0.172, output: 1.032 }, name: "Qwen3.5 397B-A17B", tiers: [{ cost: { cacheRead: 0.43, cacheWrite: 0.43, input: 0.43, output: 2.58 }, minContext: 128000 }], release: "2026-02-15" },
      "qwen3.5-flash": { cost: { cacheRead: 0.029, cacheWrite: 0.029, input: 0.029, output: 0.287 }, name: "Qwen3.5 Flash", tiers: [{ cost: { cacheRead: 0.115, cacheWrite: 0.115, input: 0.115, output: 1.147 }, minContext: 128000 }, { cost: { cacheRead: 0.172, cacheWrite: 0.172, input: 0.172, output: 1.72 }, minContext: 256000 }], release: "2026-02-23" },
      "qwen3.5-omni-flash": { cost: { cacheRead: 0.32931, cacheWrite: 0.32931, input: 0.32931, output: 1.99083 }, name: "Qwen3.5 Omni Flash", tiers: [], release: "2026-03-30" },
      "qwen3.5-omni-plus": { cost: { cacheRead: 1.047805, cacheWrite: 1.047805, input: 1.047805, output: 5.987459 }, name: "Qwen3.5 Omni Plus", tiers: [], release: "2026-03-30" },
      "qwen3.5-plus": { cost: { cacheRead: 0.115, cacheWrite: 0.115, input: 0.115, output: 0.688 }, name: "Qwen3.5 Plus", tiers: [{ cost: { cacheRead: 0.287, cacheWrite: 0.287, input: 0.287, output: 1.72 }, minContext: 128000 }, { cost: { cacheRead: 0.573, cacheWrite: 0.573, input: 0.573, output: 3.44 }, minContext: 256000 }], release: "2026-02-16" },
      "qwen3.6-27b": { cost: { cacheRead: 0.449149, cacheWrite: 0.449149, input: 0.449149, output: 2.694894 }, name: "Qwen3.6 27B", tiers: [], release: "2026-04-22" },
      "qwen3.6-35b-a3b": { cost: { cacheRead: 0.269489, cacheWrite: 0.269489, input: 0.269489, output: 1.616936 }, name: "Qwen3.6 35B-A3B", tiers: [], release: "2026-04-17" },
      "qwen3.6-flash": { cost: { cacheRead: 0.0165, cacheWrite: 0.20625, input: 0.165, output: 0.99 }, name: "Qwen3.6 Flash", tiers: [{ cost: { cacheRead: 0.066, cacheWrite: 0.825, input: 0.66, output: 3.961 }, minContext: 256000 }], release: "2026-04-27" },
      "qwen3.6-plus": { cost: { cacheRead: 0.0276, cacheWrite: 0.345, input: 0.276, output: 1.651 }, name: "Qwen3.6 Plus", tiers: [{ cost: { cacheRead: 0.1101, cacheWrite: 1.37625, input: 1.101, output: 6.602 }, minContext: 256000 }], release: "2026-04-02" },
      "qwen3.7-flash": { cost: { cacheRead: 0.005924, cacheWrite: 0.03703, input: 0.02962, output: 0.1185 }, name: "Qwen3.7 Flash", tiers: [{ cost: { cacheRead: 0.017774, cacheWrite: 0.11109, input: 0.08887, output: 0.35549 }, minContext: 32000 }, { cost: { cacheRead: 0.035548, cacheWrite: 0.22218, input: 0.17774, output: 0.71098 }, minContext: 256000 }], release: "2026-07-15" },
      "qwen3.7-max": { cost: { cacheRead: 0.33, cacheWrite: 2.0625, input: 1.65, output: 4.951 }, name: "Qwen3.7 Max", tiers: [], release: "2026-05-21" },
      "qwen3.7-plus": { cost: { cacheRead: 0.04416, cacheWrite: 0.276, input: 0.2208, output: 0.8808 }, name: "Qwen3.7 Plus", tiers: [{ cost: { cacheRead: 0.13216, cacheWrite: 0.826, input: 0.6608, output: 2.6408 }, minContext: 256000 }], release: "2026-06-02" },
      "qwen3.8-flash": { cost: { cacheRead: 0.014844, cacheWrite: 0.185547, input: 0.11875, output: 0.40073 }, name: "Qwen3.8 Flash", tiers: [], release: "2026-08-26" },
      "qwen3.8-max": { cost: { cacheRead: 0.22218, cacheWrite: 2.22179, input: 1.77744, output: 5.33231 }, name: "Qwen3.8 Max", tiers: [], release: "2026-08-03" },
      "qwen3.8-omni-flash": { cost: { cacheRead: 0.014, cacheWrite: 0.113, input: 0.113, output: 0.382 }, name: "Qwen3.8 Omni Flash", tiers: [], release: "2026-09-17" },
      "qwen4-35b-a3b": { cost: { cacheRead: 0.002997, cacheWrite: 0.074923, input: 0.059939, output: 0.359633 }, name: "Qwen4 35B-A3B", tiers: [], release: "2026-12-04" },
      "qwen4-max": { cost: { cacheRead: 0.074858, cacheWrite: 1.871454, input: 1.497163, output: 4.491489 }, name: "Qwen4 Max", tiers: [], release: "2026-11-16" },
      "siliconflow/deepseek-r1-0528": { cost: { cacheRead: 0.59686, cacheWrite: 0.59686, input: 0.59686, output: 2.387441 }, name: "siliconflow/deepseek-r1-0528", tiers: [], release: "2025-05-28" },
      "siliconflow/deepseek-v3-0324": { cost: { cacheRead: 0.29843, cacheWrite: 0.29843, input: 0.29843, output: 1.19372 }, name: "siliconflow/deepseek-v3-0324", tiers: [], release: "2025-03-24" },
      "siliconflow/deepseek-v3.1-terminus": { cost: { cacheRead: 0.59686, cacheWrite: 0.59686, input: 0.59686, output: 1.790581 }, name: "siliconflow/deepseek-v3.1-terminus", tiers: [], release: "2025-09-22" },
      "siliconflow/deepseek-v3.2": { cost: { cacheRead: 0.29843, cacheWrite: 0.29843, input: 0.29843, output: 0.447645 }, name: "siliconflow/deepseek-v3.2", tiers: [], release: "2025-12-01" },
      "stepfun/step-3.7-flash": { cost: { cacheRead: 0.040449, cacheWrite: 0.202247, input: 0.202247, output: 1.213485 }, name: "Step 3.7 Flash", tiers: [], release: "2026-05-29" },
      "stepfun/step-5": { cost: { cacheRead: 0.104781, cacheWrite: 1.047805, input: 1.047805, output: 2.99373 }, name: "Step 5", tiers: [], release: "2026-12-01" },
      "tongyi-intent-detect-v3": { cost: { cacheRead: 0.058, cacheWrite: 0.058, input: 0.058, output: 0.144 }, name: "Tongyi Intent Detect V3", tiers: [], release: "2024-01" },
      "vanchin/deepseek-v4-pro": { cost: { cacheRead: 0.149686, cacheWrite: 1.796238, input: 1.796238, output: 3.592476 }, name: "vanchin/deepseek-v4-pro", tiers: [], release: "2026-04-24" },
      "vanchin/deepseek-v4-pro-0813": { cost: { cacheRead: 0.044906, cacheWrite: 1.347178, input: 1.347178, output: 4.041535 }, name: "vanchin/deepseek-v4-pro-0813", tiers: [], release: "2026-08-13" },
      "vanchin/deepseek-v4.1-flash": { cost: { cacheRead: 0.005987, cacheWrite: 0.299373, input: 0.299373, output: 1.197492 }, name: "vanchin/deepseek-v4.1-flash", tiers: [], release: "2026-09-10" },
      "vanchin/deepseek-v4.1-flash-1214": { cost: { cacheRead: 0.005987, cacheWrite: 0.299373, input: 0.299373, output: 1.197492 }, name: "vanchin/deepseek-v4.1-flash-1214", tiers: [], release: "2026-12-14" },
      "xiaomi/mimo-v2.6-pro-ultraspeed": { cost: { cacheRead: 0.037453, cacheWrite: 4.494387, input: 4.494387, output: 8.988775 }, name: "MiMo-V2.6-Pro-UltraSpeed", tiers: [], release: "2026-09-22" }
    } },
    mistral: { name: "Mistral", source: "Mistral list", models: {
      "codestral-2508": { cost: { cacheRead: 0.03, cacheWrite: 0.3, input: 0.3, output: 0.9 }, name: "Codestral 25.08", tiers: [], release: "2025-07-30" },
      "codestral-latest": { cost: { cacheRead: 0.03, cacheWrite: 0.3, input: 0.3, output: 0.9 }, name: "Codestral (latest)", tiers: [], release: "2024-05-29" },
      "deepseek-v4-1-flash-1017": { cost: { cacheRead: 0.007, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "DeepSeek V4.1 Flash 1017", tiers: [], release: "2026-10-17" },
      "magistral-medium-latest": { cost: { cacheRead: 0.15, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Magistral Medium (latest)", tiers: [], release: "2026-04-28" },
      "ministral-14b-2512": { cost: { cacheRead: 0.02, cacheWrite: 0.2, input: 0.2, output: 0.2 }, name: "Ministral 3 14B", tiers: [], release: "2025-12-02" },
      "ministral-14b-latest": { cost: { cacheRead: 0.02, cacheWrite: 0.2, input: 0.2, output: 0.2 }, name: "Ministral 3 14B (latest)", tiers: [], release: "2025-12-02" },
      "ministral-3b-2512": { cost: { cacheRead: 0.01, cacheWrite: 0.1, input: 0.1, output: 0.1 }, name: "Ministral 3 3B", tiers: [], release: "2025-12-02" },
      "ministral-3b-latest": { cost: { cacheRead: 0.01, cacheWrite: 0.1, input: 0.1, output: 0.1 }, name: "Ministral 3 3B (latest)", tiers: [], release: "2025-12-02" },
      "ministral-8b-2512": { cost: { cacheRead: 0.015, cacheWrite: 0.15, input: 0.15, output: 0.15 }, name: "Ministral 3 8B", tiers: [], release: "2025-12-02" },
      "ministral-8b-latest": { cost: { cacheRead: 0.015, cacheWrite: 0.15, input: 0.15, output: 0.15 }, name: "Ministral 3 8B (latest)", tiers: [], release: "2025-12-02" },
      "mistral-5-flash": { cost: { cacheRead: 0.025, cacheWrite: 0.21, input: 0.21, output: 0.6 }, name: "Mistral 5 Flash", tiers: [], release: "2026-12-17" },
      "mistral-5-nano": { cost: { cacheRead: 0.0125, cacheWrite: 0.105, input: 0.105, output: 0.3 }, name: "Mistral 5 Nano", tiers: [], release: "2026-12-17" },
      "mistral-embed": { cost: { cacheRead: 0.01, cacheWrite: 0.1, input: 0.1, output: 0 }, name: "Mistral Embed", tiers: [], release: "2023-12-11" },
      "mistral-large-2512": { cost: { cacheRead: 0.05, cacheWrite: 0.5, input: 0.5, output: 1.5 }, name: "Mistral Large 3", tiers: [], release: "2025-12-02" },
      "mistral-large-4": { cost: { cacheRead: 0.07, cacheWrite: 0.7, input: 0.7, output: 2.1 }, name: "Mistral Large 4", tiers: [], release: "2026-10-05" },
      "mistral-large-latest": { cost: { cacheRead: 0.07, cacheWrite: 0.7, input: 0.7, output: 2.1 }, name: "Mistral Large (latest)", tiers: [], release: "2026-10-05" },
      "mistral-medium-2604": { cost: { cacheRead: 0.15, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Mistral Medium 3.5", tiers: [], release: "2026-04-28" },
      "mistral-medium-latest": { cost: { cacheRead: 0.15, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Mistral Medium (latest)", tiers: [], release: "2026-04-28" },
      "mistral-small-2603": { cost: { cacheRead: 0.015, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "Mistral Small 4", tiers: [], release: "2026-03-16" },
      "mistral-small-latest": { cost: { cacheRead: 0.015, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "Mistral Small (latest)", tiers: [], release: "2026-03-16" },
      "voxtral-small-2507": { cost: { cacheRead: 0.01, cacheWrite: 0.1, input: 0.1, output: 0.3 }, name: "Voxtral Small", tiers: [], release: "2025-07-15" },
      "voxtral-small-latest": { cost: { cacheRead: 0.01, cacheWrite: 0.1, input: 0.1, output: 0.3 }, name: "Voxtral Small (latest)", tiers: [], release: "2025-07-15" },
      "zai-glm-5-3": { cost: { cacheRead: 0.14, cacheWrite: 1.4, input: 1.4, output: 4.4 }, name: "GLM-5.3", tiers: [], release: "2026-08-14" },
      "zai-glm-5-3-flash": { cost: { cacheRead: 0.03, cacheWrite: 0.15, input: 0.15, output: 0.5 }, name: "GLM-5.3-Flash", tiers: [], release: "2026-08-26" },
      "zai-glm-5-4": { cost: { cacheRead: 0.18, cacheWrite: 1.4, input: 1.4, output: 4.4 }, name: "GLM-5.4", tiers: [], release: "2026-11-23" }
    } },
    xai: { name: "xAI", source: "xAI list", models: {
      "grok-4.20-0309-non-reasoning": { cost: { cacheRead: 0.2, cacheWrite: 1.25, input: 1.25, output: 2.5 }, name: "Grok 4.20 (Non-Reasoning)", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 2.5, input: 2.5, output: 5 }, minContext: 200000 }], release: "2026-03-09" },
      "grok-4.20-0309-reasoning": { cost: { cacheRead: 0.2, cacheWrite: 1.25, input: 1.25, output: 2.5 }, name: "Grok 4.20 (Reasoning)", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 2.5, input: 2.5, output: 5 }, minContext: 200000 }], release: "2026-03-09" },
      "grok-4.20-multi-agent-0309": { cost: { cacheRead: 0.2, cacheWrite: 1.25, input: 1.25, output: 2.5 }, name: "Grok 4.20 Multi-Agent", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 2.5, input: 2.5, output: 5 }, minContext: 200000 }], release: "2026-03-09" },
      "grok-4.3": { cost: { cacheRead: 0.2, cacheWrite: 1.25, input: 1.25, output: 2.5 }, name: "Grok 4.3", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 2.5, input: 2.5, output: 5 }, minContext: 200000 }], release: "2026-04-17" },
      "grok-4.5": { cost: { cacheRead: 0.3, cacheWrite: 2, input: 2, output: 6 }, name: "Grok 4.5", tiers: [{ cost: { cacheRead: 0.6, cacheWrite: 4, input: 4, output: 12 }, minContext: 200000 }], release: "2026-07-08" },
      "grok-4.6": { cost: { cacheRead: 0.5, cacheWrite: 2, input: 2, output: 6 }, name: "Grok 4.6", tiers: [{ cost: { cacheRead: 1, cacheWrite: 4, input: 4, output: 12 }, minContext: 200000 }], release: "2026-08-12" },
      "grok-4.7": { cost: { cacheRead: 0.5, cacheWrite: 2, input: 2, output: 6 }, name: "Grok 4.7", tiers: [{ cost: { cacheRead: 1, cacheWrite: 4, input: 4, output: 12 }, minContext: 200000 }], release: "2026-09-21" }
    } },
    zhipuai: { name: "Zhipu AI", source: "Zhipu AI list", models: {
      "glm-4.5": { cost: { cacheRead: 0.11, cacheWrite: 0, input: 0.6, output: 2.2 }, name: "GLM-4.5", tiers: [], release: "2025-07-28" },
      "glm-4.5-air": { cost: { cacheRead: 0.0239, cacheWrite: 0, input: 0.11952, output: 0.89637 }, name: "GLM-4.5-Air", tiers: [{ cost: { cacheRead: 0.03585, cacheWrite: 0, input: 0.17927, output: 1.19516 }, minContext: 32000 }], release: "2025-07-28" },
      "glm-4.5-flash": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "GLM-4.5-Flash", tiers: [], release: "2025-07-28" },
      "glm-4.5v": { cost: { cacheRead: 0.05976, cacheWrite: 0, input: 0.29879, output: 0.89637 }, name: "GLM-4.5V", tiers: [{ cost: { cacheRead: 0.11952, cacheWrite: 0, input: 0.59758, output: 1.79274 }, minContext: 32000 }], release: "2025-08-11" },
      "glm-4.6": { cost: { cacheRead: 0.11, cacheWrite: 0, input: 0.6, output: 2.2 }, name: "GLM-4.6", tiers: [], release: "2025-09-30" },
      "glm-4.6v": { cost: { cacheRead: 0.02988, cacheWrite: 0, input: 0.1494, output: 0.44819 }, name: "GLM-4.6V", tiers: [{ cost: { cacheRead: 0.05976, cacheWrite: 0, input: 0.29879, output: 0.89637 }, minContext: 32000 }], release: "2025-12-08" },
      "glm-4.6v-flash": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "GLM-4.6V-Flash", tiers: [], release: "2025-12-08" },
      "glm-4.7": { cost: { cacheRead: 0.08964, cacheWrite: 0, input: 0.44819, output: 2.09153 }, name: "GLM-4.7", tiers: [{ cost: { cacheRead: 0.11952, cacheWrite: 0, input: 0.59758, output: 2.39032 }, minContext: 32000 }], release: "2025-12-22" },
      "glm-4.7-flash": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "GLM-4.7-Flash", tiers: [], release: "2026-01-19" },
      "glm-4.7-flashx": { cost: { cacheRead: 0.01494, cacheWrite: 0, input: 0.0747, output: 0.44819 }, name: "GLM-4.7-FlashX", tiers: [], release: "2026-01-19" },
      "glm-5": { cost: { cacheRead: 0.1494, cacheWrite: 0, input: 0.59758, output: 2.68911 }, name: "GLM-5", tiers: [{ cost: { cacheRead: 0.22409, cacheWrite: 0, input: 0.89637, output: 3.28669 }, minContext: 32000 }], release: "2026-02-12" },
      "glm-5.1": { cost: { cacheRead: 0.19421, cacheWrite: 0, input: 0.89637, output: 3.58548 }, name: "GLM-5.1", tiers: [{ cost: { cacheRead: 0.29879, cacheWrite: 0, input: 1.19516, output: 4.18306 }, minContext: 32000 }], release: "2026-04-07" },
      "glm-5.2": { cost: { cacheRead: 0.29879, cacheWrite: 0, input: 1.19516, output: 4.18306 }, name: "GLM-5.2", tiers: [], release: "2026-06-16" },
      "glm-5.3": { cost: { cacheRead: 0.29879, cacheWrite: 0, input: 1.19516, output: 4.18306 }, name: "GLM-5.3", tiers: [], release: "2026-08-14" },
      "glm-5.3-flash": { cost: { cacheRead: 0.03436, cacheWrite: 0, input: 0.11952, output: 0.41831 }, name: "GLM-5.3-Flash", tiers: [], release: "2026-08-26" },
      "glm-5.3-flashx": { cost: { cacheRead: 0.08516, cacheWrite: 0, input: 0.29879, output: 1.04577 }, name: "GLM-5.3-FlashX", tiers: [], release: "2026-09-18" },
      "glm-5.3-flashx-legal": { cost: { cacheRead: 0.08534, cacheWrite: 0, input: 0.29943, output: 1.04801 }, name: "GLM-5.3-FlashX-Legal", tiers: [], release: "2026-11-02" },
      "glm-5.4": { cost: { cacheRead: 0.29879, cacheWrite: 0, input: 1.19516, output: 4.18306 }, name: "GLM-5.4", tiers: [], release: "2026-11-23" },
      "glm-5v-turbo": { cost: { cacheRead: 0.17927, cacheWrite: 0, input: 0.74698, output: 3.28669 }, name: "GLM-5V-Turbo", tiers: [{ cost: { cacheRead: 0.26891, cacheWrite: 0, input: 1.04577, output: 3.88427 }, minContext: 32000 }], release: "2026-04-02" }
    } },
    zai: { name: "Z.AI", source: "Z.AI list", models: {
      "glm-4-32b-0414-128k": { cost: { cacheRead: 0.1, cacheWrite: 0.1, input: 0.1, output: 0.1 }, name: "GLM-4-32B-0414-128K", tiers: [], release: "2025-04-14" },
      "glm-4.5": { cost: { cacheRead: 0.11, cacheWrite: 0, input: 0.6, output: 2.2 }, name: "GLM-4.5", tiers: [], release: "2025-07-28" },
      "glm-4.5-air": { cost: { cacheRead: 0.03, cacheWrite: 0, input: 0.2, output: 1.1 }, name: "GLM-4.5-Air", tiers: [], release: "2025-07-28" },
      "glm-4.5-flash": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "GLM-4.5-Flash", tiers: [], release: "2025-07-28" },
      "glm-4.5v": { cost: { cacheRead: 0.11, cacheWrite: 0, input: 0.6, output: 1.8 }, name: "GLM-4.5V", tiers: [], release: "2025-08-11" },
      "glm-4.6": { cost: { cacheRead: 0.11, cacheWrite: 0, input: 0.6, output: 2.2 }, name: "GLM-4.6", tiers: [], release: "2025-09-30" },
      "glm-4.6v": { cost: { cacheRead: 0.05, cacheWrite: 0, input: 0.3, output: 0.9 }, name: "GLM-4.6V", tiers: [], release: "2025-12-08" },
      "glm-4.6v-flash": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "GLM-4.6V-Flash", tiers: [], release: "2025-12-08" },
      "glm-4.7": { cost: { cacheRead: 0.11, cacheWrite: 0, input: 0.6, output: 2.2 }, name: "GLM-4.7", tiers: [], release: "2025-12-22" },
      "glm-4.7-flash": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "GLM-4.7-Flash", tiers: [], release: "2026-01-19" },
      "glm-4.7-flashx": { cost: { cacheRead: 0.01, cacheWrite: 0, input: 0.07, output: 0.4 }, name: "GLM-4.7-FlashX", tiers: [], release: "2026-01-19" },
      "glm-5": { cost: { cacheRead: 0.2, cacheWrite: 0, input: 1, output: 3.2 }, name: "GLM-5", tiers: [], release: "2026-02-12" },
      "glm-5-turbo": { cost: { cacheRead: 0.24, cacheWrite: 0, input: 1.2, output: 4 }, name: "GLM-5-Turbo", tiers: [], release: "2026-03-15" },
      "glm-5.1": { cost: { cacheRead: 0.26, cacheWrite: 0, input: 1.4, output: 4.4 }, name: "GLM-5.1", tiers: [], release: "2026-04-07" },
      "glm-5.2": { cost: { cacheRead: 0.26, cacheWrite: 0, input: 1.4, output: 4.4 }, name: "GLM-5.2", tiers: [], release: "2026-06-16" },
      "glm-5.3": { cost: { cacheRead: 0.26, cacheWrite: 0, input: 1.4, output: 4.4 }, name: "GLM-5.3", tiers: [], release: "2026-08-14" },
      "glm-5.3-flash": { cost: { cacheRead: 0.03, cacheWrite: 0, input: 0.15, output: 0.5 }, name: "GLM-5.3-Flash", tiers: [], release: "2026-08-26" },
      "glm-5.3-flashx": { cost: { cacheRead: 0.075, cacheWrite: 0, input: 0.37, output: 1.25 }, name: "GLM-5.3-FlashX", tiers: [], release: "2026-09-18" },
      "glm-5.3-flashx-legal": { cost: { cacheRead: 0.075, cacheWrite: 0, input: 0.37, output: 1.25 }, name: "GLM-5.3-FlashX-Legal", tiers: [], release: "2026-11-02" },
      "glm-5.4": { cost: { cacheRead: 0.26, cacheWrite: 0, input: 1.4, output: 4.4 }, name: "GLM-5.4", tiers: [], release: "2026-11-23" },
      "glm-5v-turbo": { cost: { cacheRead: 0.24, cacheWrite: 0, input: 1.2, output: 4 }, name: "GLM-5V-Turbo", tiers: [], release: "2026-04-02" }
    } },
    cohere: { name: "Cohere", source: "Cohere list", models: {
      "c4ai-aya-expanse-32b": { cost: { cacheRead: 0.5, cacheWrite: 0.5, input: 0.5, output: 1.5 }, name: "Aya Expanse 32B", tiers: [], release: "2024-10-24" },
      "command-a-03-2025": { cost: { cacheRead: 2.5, cacheWrite: 2.5, input: 2.5, output: 10 }, name: "Command A", tiers: [], release: "2025-03-13" },
      "command-a-plus-05-2026": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Command A Plus", tiers: [], release: "2026-05-20" },
      "command-a-reasoning-08-2025": { cost: { cacheRead: 2.5, cacheWrite: 2.5, input: 2.5, output: 10 }, name: "Command A Reasoning", tiers: [], release: "2025-08-21" },
      "command-a-translate-08-2025": { cost: { cacheRead: 2.5, cacheWrite: 2.5, input: 2.5, output: 10 }, name: "Command A Translate", tiers: [], release: "2025-08-28" },
      "command-a-vision-07-2025": { cost: { cacheRead: 2.5, cacheWrite: 2.5, input: 2.5, output: 10 }, name: "Command A Vision", tiers: [], release: "2025-07-31" },
      "command-r-08-2024": { cost: { cacheRead: 0.15, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "Command R", tiers: [], release: "2024-08-30" },
      "command-r-plus-08-2024": { cost: { cacheRead: 2.5, cacheWrite: 2.5, input: 2.5, output: 10 }, name: "Command R+", tiers: [], release: "2024-08-30" },
      "command-r7b-12-2024": { cost: { cacheRead: 0.0375, cacheWrite: 0.0375, input: 0.0375, output: 0.15 }, name: "Command R7B", tiers: [], release: "2024-12-13" },
      "command-r7b-arabic-02-2025": { cost: { cacheRead: 0.0375, cacheWrite: 0.0375, input: 0.0375, output: 0.15 }, name: "Command R7B Arabic", tiers: [], release: "2025-02-27" },
      "north-mini-code-1-0": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "North Mini Code", tiers: [], release: "2026-06-09" },
      "north-mini-code-1.0": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "North Mini Code", tiers: [], release: "2026-06-09" },
      "north-small-translate-09-2026": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "North Small Translate", tiers: [], release: "2026-09-09" },
      "north-small-translate-1.0": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "North Small Translate", tiers: [], release: "2026-09-09" }
    } },
    groq: { name: "Groq", source: "Groq list", models: {
      "allam-2-7b": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "ALLaM-2-7b", tiers: [], release: "2025-01-23" },
      "meta-llama/llama-prompt-guard-2-22m": { cost: { cacheRead: 0.03, cacheWrite: 0.03, input: 0.03, output: 0.03 }, name: "Llama Prompt Guard 2 22M", tiers: [], release: "2025-04-29" },
      "meta-llama/llama-prompt-guard-2-86m": { cost: { cacheRead: 0.04, cacheWrite: 0.04, input: 0.04, output: 0.04 }, name: "Prompt Guard 2 86M", tiers: [], release: "2025-04-29" },
      "openai/gpt-oss-120b": { cost: { cacheRead: 0.17, cacheWrite: 0.33, input: 0.33, output: 0.71 }, name: "GPT OSS 120B", tiers: [], release: "2025-08-05" },
      "openai/gpt-oss-20b": { cost: { cacheRead: 0.09, cacheWrite: 0.17, input: 0.17, output: 0.36 }, name: "GPT OSS 20B", tiers: [], release: "2025-08-05" },
      "openai/gpt-oss-safeguard-20b": { cost: { cacheRead: 0.09, cacheWrite: 0.17, input: 0.17, output: 0.36 }, name: "Safety GPT OSS 20B", tiers: [], release: "2025-10-29" },
      "qwen/qwen3.8-27b": { cost: { cacheRead: 0.8, cacheWrite: 0.8, input: 0.8, output: 4 }, name: "Qwen3.8 27B", tiers: [], release: "2026-08-14" }
    } },
    cerebras: { name: "Cerebras", source: "Cerebras list", models: {
      "gpt-oss-120b": { cost: { cacheRead: 0.35, cacheWrite: 0.35, input: 0.35, output: 0.75 }, name: "GPT OSS 120B", tiers: [], release: "2025-08-05" },
      "inkling-2-small": { cost: { cacheRead: 0.19, cacheWrite: 0.19, input: 0.19, output: 1.5 }, name: "Inkling 2 Small", tiers: [], release: "2026-11-05" },
      "qwen-3.8-27b": { cost: { cacheRead: 0.99, cacheWrite: 0.99, input: 0.99, output: 1.49 }, name: "Qwen3.8 27B", tiers: [], release: "2026-08-14" }
    } },
    openrouter: { name: "OpenRouter", source: "OpenRouter list", models: {
      "aion-labs/aion-2.0": { cost: { cacheRead: 0.2, cacheWrite: 0.8, input: 0.8, output: 1.6 }, name: "Aion-2.0", tiers: [], release: "2025-12-21" },
      "aion-labs/aion-3.0": { cost: { cacheRead: 0.75, cacheWrite: 3, input: 3, output: 6 }, name: "Aion-3.0", tiers: [], release: "2026-05-05" },
      "aion-labs/aion-3.0-mini": { cost: { cacheRead: 0.18, cacheWrite: 0.7, input: 0.7, output: 1.4 }, name: "Aion-3.0-Mini", tiers: [], release: "2026-05-14" },
      "aion-labs/aion-3.5": { cost: { cacheRead: 0.75, cacheWrite: 3, input: 3, output: 6 }, name: "Aion 3.5", tiers: [], release: "2026-09-23" },
      "aion-labs/aion-3.5-mini": { cost: { cacheRead: 0.18, cacheWrite: 0.7, input: 0.7, output: 1.4 }, name: "Aion 3.5 Mini", tiers: [], release: "2026-09-23" },
      "aion-labs/aion-rp-llama-3.1-8b": { cost: { cacheRead: 0.8, cacheWrite: 0.8, input: 0.8, output: 1.6 }, name: "Aion-RP 1.0 (8B)", tiers: [], release: "2025-02-04" },
      "amazon/ergo-1.0": { cost: { cacheRead: 0.03, cacheWrite: 1, input: 1, output: 3 }, name: "Ergo 1.0", tiers: [], release: "2026-12-01" },
      "amazon/ergo-1.0:tee": { cost: { cacheRead: 0.0544, cacheWrite: 1.6, input: 1.6, output: 5.05 }, name: "Amazon Ergo (TEE)", tiers: [], release: "2026-12-01" },
      "amazon/nova-2-lite-v1": { cost: { cacheRead: 0.33, cacheWrite: 0.33, input: 0.33, output: 2.75 }, name: "Nova 2 Lite", tiers: [], release: "2025-12-02" },
      "amazon/nova-lite-v1": { cost: { cacheRead: 0.06, cacheWrite: 0.06, input: 0.06, output: 0.24 }, name: "Nova Lite 1.0", tiers: [], release: "2024-12-05" },
      "amazon/nova-micro-v1": { cost: { cacheRead: 0.035, cacheWrite: 0.035, input: 0.035, output: 0.14 }, name: "Nova Micro 1.0", tiers: [], release: "2024-12-05" },
      "amazon/nova-pro-v1": { cost: { cacheRead: 0.8, cacheWrite: 0.8, input: 0.8, output: 3.2 }, name: "Nova Pro 1.0", tiers: [], release: "2024-12-05" },
      "anthropic/claude-fable-5": { cost: { cacheRead: 1, cacheWrite: 12.5, input: 10, output: 50 }, name: "Claude Fable 5", tiers: [], release: "2026-06-09" },
      "anthropic/claude-fable-5.1": { cost: { cacheRead: 0.25, cacheWrite: 12.5, input: 10, output: 50 }, name: "Claude Fable 5.1", tiers: [], release: "2026-09-01" },
      "anthropic/claude-fable-5.2": { cost: { cacheRead: 0.2, cacheWrite: 10, input: 8, output: 40 }, name: "Claude Fable 5.2", tiers: [], release: "2026-11-09" },
      "anthropic/claude-haiku-4.5": { cost: { cacheRead: 0.1, cacheWrite: 1.25, input: 1, output: 5 }, name: "Claude Haiku 4.5 (latest)", tiers: [], release: "2025-10-15" },
      "anthropic/claude-haiku-5.5": { cost: { cacheRead: 0.01, cacheWrite: 0.125, input: 0.1, output: 0.5 }, name: "Claude Haiku 5.5", tiers: [{ cost: { cacheRead: 0.05, cacheWrite: 0.625, input: 0.5, output: 2.5 }, minContext: 1e5 }], release: "2026-10-07" },
      "anthropic/claude-opus-4.1": { cost: { cacheRead: 1.5, cacheWrite: 18.75, input: 15, output: 75 }, name: "Claude Opus 4.1 (latest)", tiers: [], release: "2025-08-05" },
      "anthropic/claude-opus-4.5": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 25 }, name: "Claude Opus 4.5 (latest)", tiers: [], release: "2025-11-24" },
      "anthropic/claude-opus-4.6": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 25 }, name: "Claude Opus 4.6", tiers: [], release: "2026-02-05" },
      "anthropic/claude-opus-4.7": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 25 }, name: "Claude Opus 4.7", tiers: [], release: "2026-04-16" },
      "anthropic/claude-opus-4.8": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 25 }, name: "Claude Opus 4.8", tiers: [], release: "2026-05-28" },
      "anthropic/claude-opus-5": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 25 }, name: "Claude Opus 5", tiers: [], release: "2026-07-24" },
      "anthropic/claude-opus-5.5": { cost: { cacheRead: 0.2, cacheWrite: 5, input: 4, output: 20 }, name: "Claude Opus 5.5", tiers: [], release: "2026-09-22" },
      "anthropic/claude-opus-5.6": { cost: { cacheRead: 0.2, cacheWrite: 5, input: 4, output: 20 }, name: "Claude Opus 5.6", tiers: [], release: "2026-12-21" },
      "anthropic/claude-sonnet-4.5": { cost: { cacheRead: 0.3, cacheWrite: 3.75, input: 3, output: 15 }, name: "Claude Sonnet 4.5 (latest)", tiers: [], release: "2025-09-29" },
      "anthropic/claude-sonnet-4.6": { cost: { cacheRead: 0.3, cacheWrite: 3.75, input: 3, output: 15 }, name: "Claude Sonnet 4.6", tiers: [], release: "2026-02-17" },
      "anthropic/claude-sonnet-5": { cost: { cacheRead: 0.2, cacheWrite: 2.5, input: 2, output: 10 }, name: "Claude Sonnet 5", tiers: [], release: "2026-06-30" },
      "anthropic/claude-sonnet-5.5": { cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 10 }, name: "Claude Sonnet 5.5", tiers: [], release: "2026-09-28" },
      "anthropic/claude-sonnet-5.6": { cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 10 }, name: "Claude Sonnet 5.6", tiers: [], release: "2026-12-21" },
      "baidu/ernie-5.5-flash-preview": { cost: { cacheRead: 0.028, cacheWrite: 0.28, input: 0.28, output: 1.13 }, name: "ERNIE-5.5-Flash-Preview", tiers: [], release: "2026-11-10" },
      "baidu/ernie-light-dt-1.0-intl": { cost: { cacheRead: 0.113, cacheWrite: 1.13, input: 1.13, output: 3.94 }, name: "ERNIE-Light-DT-1.0", tiers: [], release: "2026-11-10" },
      "bytedance-seed/seed-2-1-turbo": { cost: { cacheRead: 0.5, cacheWrite: 0.5, input: 0.5, output: 2.5 }, name: "Seed 2.1 Turbo", tiers: [], release: "2026-06-23" },
      "bytedance-seed/seed-2.0-lite": { cost: { cacheRead: 0.25, cacheWrite: 0.25, input: 0.25, output: 2 }, name: "Seed 2.0 Lite", tiers: [{ cost: { cacheRead: 0.5, cacheWrite: 0.5, input: 0.5, output: 4 }, minContext: 128000 }], release: "2026-02-14" },
      "bytedance-seed/seed-2.0-mini": { cost: { cacheRead: 0.1, cacheWrite: 0.1, input: 0.1, output: 0.4 }, name: "Seed 2.0 Mini", tiers: [{ cost: { cacheRead: 0.2, cacheWrite: 0.2, input: 0.2, output: 0.8 }, minContext: 128000 }], release: "2026-02-14" },
      "bytedance/ui-tars-1.5-7b": { cost: { cacheRead: 0.1, cacheWrite: 0.1, input: 0.1, output: 0.2 }, name: "UI-TARS 1.5 7B", tiers: [], release: "2025-04-16" },
      "cognitivecomputations/dolphin-mistral-24b-venice-edition": { cost: { cacheRead: 0.2, cacheWrite: 0.2, input: 0.2, output: 0.9 }, name: "Uncensored", tiers: [], release: "2025-07-09" },
      "cohere/command-a": { cost: { cacheRead: 2.5, cacheWrite: 2.5, input: 2.5, output: 10 }, name: "Command A", tiers: [], release: "2025-03-13" },
      "cohere/command-a-plus": { cost: { cacheRead: 0.15, cacheWrite: 0.3, input: 0.3, output: 1.5 }, name: "Command A+", tiers: [], release: "2026-05-20" },
      "cohere/command-r-08-2024": { cost: { cacheRead: 0.15, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "Command R", tiers: [], release: "2024-08-30" },
      "cohere/command-r-plus-08-2024": { cost: { cacheRead: 2.5, cacheWrite: 2.5, input: 2.5, output: 10 }, name: "Command R+", tiers: [], release: "2024-08-30" },
      "cohere/command-r7b-12-2024": { cost: { cacheRead: 0.0375, cacheWrite: 0.0375, input: 0.0375, output: 0.15 }, name: "Command R7B", tiers: [], release: "2024-12-13" },
      "deepseek/deepseek-chat": { cost: { cacheRead: 0.2574, cacheWrite: 0.2574, input: 0.2574, output: 1.0287 }, name: "DeepSeek Chat", tiers: [], release: "2025-12-01" },
      "deepseek/deepseek-chat-v3-0324": { cost: { cacheRead: 0.25, cacheWrite: 0.25, input: 0.25, output: 1 }, name: "DeepSeek V3 0324", tiers: [], release: "2025-03-24" },
      "deepseek/deepseek-chat-v3.1": { cost: { cacheRead: 0.13, cacheWrite: 0.25, input: 0.25, output: 0.95 }, name: "DeepSeek V3.1", tiers: [], release: "2025-08-21" },
      "deepseek/deepseek-r1-0528": { cost: { cacheRead: 0.35, cacheWrite: 0.5, input: 0.5, output: 2.15 }, name: "DeepSeek R1 0528", tiers: [], release: "2025-05-28" },
      "deepseek/deepseek-v3.1-terminus": { cost: { cacheRead: 0.27, cacheWrite: 0.27, input: 0.27, output: 1 }, name: "DeepSeek-V3.1-Terminus", tiers: [], release: "2025-09-22" },
      "deepseek/deepseek-v3.2": { cost: { cacheRead: 0.13, cacheWrite: 0.26, input: 0.26, output: 0.38 }, name: "DeepSeek V3.2", tiers: [], release: "2025-12-01" },
      "deepseek/deepseek-v3.2-exp": { cost: { cacheRead: 0.27, cacheWrite: 0.27, input: 0.27, output: 0.41 }, name: "DeepSeek-V3.2-Exp", tiers: [], release: "2025-09-29" },
      "deepseek/deepseek-v3.2:tee": { cost: { cacheRead: 0.2982, cacheWrite: 1.42, input: 1.42, output: 4.7 }, name: "DeepSeek V3.2 (TEE)", tiers: [], release: "2025-12-01" },
      "deepseek/deepseek-v4-flash": { cost: { cacheRead: 0.018, cacheWrite: 0.09, input: 0.09, output: 0.18 }, name: "DeepSeek V4 Flash", tiers: [], release: "2026-04-24" },
      "deepseek/deepseek-v4-flash-0731": { cost: { cacheRead: 0.015, cacheWrite: 0.06, input: 0.06, output: 0.18 }, name: "DeepSeek V4 Flash 0731", tiers: [], release: "2026-07-31" },
      "deepseek/deepseek-v4-flash-vision-exp": { cost: { cacheRead: 0.0069, cacheWrite: 0.2156, input: 0.2156, output: 0.6468 }, name: "DeepSeek V4 Flash Vision Exp", tiers: [], release: "2026-08-21" },
      "deepseek/deepseek-v4-pro": { cost: { cacheRead: 0.2, cacheWrite: 0.89, input: 0.89, output: 1.5069 }, name: "DeepSeek V4 Pro", tiers: [], release: "2026-04-24" },
      "deepseek/deepseek-v4-pro-0813": { cost: { cacheRead: 0.044, cacheWrite: 1.32, input: 1.32, output: 3.96 }, name: "DeepSeek V4 Pro 0813", tiers: [], release: "2026-08-13" },
      "deepseek/deepseek-v4.1-flash": { cost: { cacheRead: 0.018, cacheWrite: 0.05, input: 0.05, output: 0.24 }, name: "DeepSeek V4.1 Flash", tiers: [], release: "2026-09-10" },
      "deepseek/deepseek-v4.1-flash-1017": { cost: { cacheRead: 0.0111, cacheWrite: 0.04, input: 0.04, output: 0.3 }, name: "DeepSeek V4.1 Flash 1017", tiers: [], release: "2026-10-17" },
      "deepseek/deepseek-v4.1-flash-1017:tee": { cost: { cacheRead: 0.006, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "DeepSeek V4.1 Flash 1017 (TEE)", tiers: [], release: "2026-10-17" },
      "deepseek/deepseek-v4.1-flash-1214": { cost: { cacheRead: 0.018, cacheWrite: 0.02, input: 0.02, output: 0.1 }, name: "DeepSeek V4.1 Flash 1214", tiers: [], release: "2026-12-14" },
      "deepseek/deepseek-v4.1-flash-1214:tee": { cost: { cacheRead: 0.0021, cacheWrite: 0.21, input: 0.21, output: 1.1 }, name: "DeepSeek V4.1 Flash 1214 (TEE)", tiers: [], release: "2026-12-14" },
      "elorian/glimpse": { cost: { cacheRead: 0.06, cacheWrite: 0.6, input: 0.6, output: 3 }, name: "Glimpse", tiers: [], release: "2026-10-16" },
      "fireworks/ember-1": { cost: { cacheRead: 0.3, cacheWrite: 3, input: 3, output: 15 }, name: "Ember-1", tiers: [], release: "2026-09-22" },
      "google/gemini-2.5-flash-image": { cost: { cacheRead: 0.03, cacheWrite: 0.083333, input: 0.3, output: 2.5 }, name: "Nano Banana", tiers: [], release: "2025-10-02" },
      "google/gemini-2.5-flash-lite": { cost: { cacheRead: 0.01, cacheWrite: 0.083333, input: 0.1, output: 0.4 }, name: "Gemini 2.5 Flash-Lite", tiers: [], release: "2025-07-22" },
      "google/gemini-3-flash-preview": { cost: { cacheRead: 0.05, cacheWrite: 0.083333, input: 0.5, output: 3 }, name: "Gemini 3 Flash Preview", tiers: [], release: "2025-12-17" },
      "google/gemini-3-pro-image": { cost: { cacheRead: 0.2, cacheWrite: 0.375, input: 2, output: 12 }, name: "Nano Banana Pro", tiers: [], release: "2026-05-28" },
      "google/gemini-3.1-flash-image": { cost: { cacheRead: 0.5, cacheWrite: 0.5, input: 0.5, output: 3 }, name: "Nano Banana 2", tiers: [], release: "2026-05-28" },
      "google/gemini-3.1-flash-lite": { cost: { cacheRead: 0.025, cacheWrite: 0.083333, input: 0.25, output: 1.5 }, name: "Gemini 3.1 Flash Lite", tiers: [], release: "2026-05-07" },
      "google/gemini-3.1-flash-lite-image": { cost: { cacheRead: 0.25, cacheWrite: 0.25, input: 0.25, output: 1.5 }, name: "Nano Banana 2 Lite", tiers: [], release: "2026-06-30" },
      "google/gemini-3.1-pro-preview": { cost: { cacheRead: 0.2, cacheWrite: 0.375, input: 2, output: 12 }, name: "Gemini 3.1 Pro Preview", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 4, input: 4, output: 18 }, minContext: 200000 }], release: "2026-02-19" },
      "google/gemini-3.1-pro-preview-customtools": { cost: { cacheRead: 0.2, cacheWrite: 0.375, input: 2, output: 12 }, name: "Gemini 3.1 Pro Preview Custom Tools", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 4, input: 4, output: 18 }, minContext: 200000 }], release: "2026-02-19" },
      "google/gemini-3.5-flash": { cost: { cacheRead: 0.15, cacheWrite: 0.083333, input: 1.5, output: 9 }, name: "Gemini 3.5 Flash", tiers: [], release: "2026-05-19" },
      "google/gemini-3.5-flash-lite": { cost: { cacheRead: 0.03, cacheWrite: 0.083333, input: 0.3, output: 2.5 }, name: "Gemini 3.5 Flash Lite", tiers: [], release: "2026-07-21" },
      "google/gemini-3.6-flash": { cost: { cacheRead: 0.075, cacheWrite: 0.041667, input: 0.75, output: 3.75 }, name: "Gemini 3.6 Flash", tiers: [], release: "2026-07-21" },
      "google/gemini-3.7-flash": { cost: { cacheRead: 0.075, cacheWrite: 0.041667, input: 0.75, output: 3.75 }, name: "Gemini 3.7 Flash", tiers: [], release: "2026-08-13" },
      "google/gemini-3.8-flash": { cost: { cacheRead: 0.075, cacheWrite: 0.041667, input: 0.75, output: 3.75 }, name: "Gemini 3.8 Flash", tiers: [], release: "2026-09-02" },
      "google/gemini-4-argon": { cost: { cacheRead: 0.2, cacheWrite: 4, input: 4, output: 20 }, name: "Gemini 4 Argon", tiers: [], release: "2026-10-13" },
      "google/gemini-4-carbon": { cost: { cacheRead: 0.2, cacheWrite: 4, input: 4, output: 20 }, name: "Gemini 4 Carbon", tiers: [], release: "2026-11-10" },
      "google/gemini-4-hydrogen": { cost: { cacheRead: 0.075, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Gemini 4 Hydrogen", tiers: [], release: "2026-11-12" },
      "google/gemini-4-neon": { cost: { cacheRead: 0.15, cacheWrite: 3, input: 3, output: 15 }, name: "Gemini 4 Neon", tiers: [], release: "2026-11-18" },
      "google/gemini-helium": { cost: { cacheRead: 0.075, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Gemini Helium", tiers: [], release: "2026-12-18" },
      "google/gemini-nano-banana-2.1": { cost: { cacheRead: 1.5, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Nano Banana 2.1", tiers: [], release: "2026-10-06" },
      "google/gemini-nano-banana-3": { cost: { cacheRead: 1.5, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Nano Banana 3", tiers: [], release: "2026-12-08" },
      "google/gemini-omni-1.1-flash": { cost: { cacheRead: 1.5, cacheWrite: 1.5, input: 1.5, output: 9 }, name: "Gemini Omni 1.1 Flash", tiers: [], release: "2026-08-27" },
      "google/gemini-omni-1.2-flash": { cost: { cacheRead: 1.5, cacheWrite: 1.5, input: 1.5, output: 9 }, name: "Gemini Omni 1.2 Flash", tiers: [], release: "2026-11-05" },
      "google/gemma-2-27b-it": { cost: { cacheRead: 0.65, cacheWrite: 0.65, input: 0.65, output: 0.65 }, name: "Gemma 2 27B", tiers: [], release: "2024-07-13" },
      "google/gemma-3-12b-it": { cost: { cacheRead: 0.05, cacheWrite: 0.05, input: 0.05, output: 0.15 }, name: "Gemma 3 12B IT", tiers: [], release: "2025-03-12" },
      "google/gemma-3-27b-it": { cost: { cacheRead: 0.04, cacheWrite: 0.08, input: 0.08, output: 0.45 }, name: "Gemma 3 27B IT", tiers: [], release: "2025-03-12" },
      "google/gemma-3-4b-it": { cost: { cacheRead: 0.05, cacheWrite: 0.05, input: 0.05, output: 0.1 }, name: "Gemma 3 4B IT", tiers: [], release: "2025-03-12" },
      "google/gemma-4-26b-a4b-it": { cost: { cacheRead: 0.0375, cacheWrite: 0.075, input: 0.075, output: 0.225 }, name: "Gemma 4 26B A4B IT", tiers: [], release: "2026-04-02" },
      "google/gemma-4-26b-a4b-it:free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Gemma 4 26B A4B  (free)", tiers: [], release: "2026-04-02" },
      "google/gemma-4-26b-a4b-it:tee": { cost: { cacheRead: 0.00864, cacheWrite: 0.032, input: 0.032, output: 0.117 }, name: "Gemma 4 26B A4B  (TEE)", tiers: [], release: "2026-04-02" },
      "google/gemma-4-31b-it": { cost: { cacheRead: 0.2, cacheWrite: 0.2, input: 0.2, output: 0.4 }, name: "Gemma 4 31B IT", tiers: [], release: "2026-04-02" },
      "google/gemma-4-31b-it:free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Gemma 4 31B (free)", tiers: [], release: "2026-04-02" },
      "google/gemma-4-31b-it:tee": { cost: { cacheRead: 0.05605, cacheWrite: 0.095, input: 0.095, output: 0.29 }, name: "Gemma 4 31B (TEE)", tiers: [], release: "2026-04-02" },
      "google/lyria-3-clip-preview": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Lyria 3 Clip Preview", tiers: [], release: "2026-03-25" },
      "google/lyria-3-pro-preview": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Lyria 3 Pro Preview", tiers: [], release: "2026-03-25" },
      "google/lyria-4": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Lyria 4", tiers: [], release: "2026-12-15" },
      "gryphe/mythomax-l2-13b": { cost: { cacheRead: 0.08, cacheWrite: 0.08, input: 0.08, output: 0.11 }, name: "MythoMax L2 13B", tiers: [], release: "2023-08-10" },
      "ibm-granite/granite-4.2-8b": { cost: { cacheRead: 0.015, cacheWrite: 0.06, input: 0.06, output: 0.15 }, name: "Granite 4.2 8B", tiers: [], release: "2026-08-25" },
      "inclusionai/ling-3.1-flash": { cost: { cacheRead: 0.08, cacheWrite: 0.4, input: 0.4, output: 1.2 }, name: "Ling 3.1 Flash", tiers: [], release: "2026-09-29" },
      "inclusionai/ling-3.2-air": { cost: { cacheRead: 0.05, cacheWrite: 0.5, input: 0.5, output: 1 }, name: "Ling 3.2 Air", tiers: [], release: "2026-11-24" },
      "inclusionai/ling-3.2-flash": { cost: { cacheRead: 0.06, cacheWrite: 0.3, input: 0.3, output: 0.9 }, name: "Ling 3.2 Flash", tiers: [], release: "2026-11-05" },
      "inclusionai/lingsante-3.1-air-vl": { cost: { cacheRead: 0.024, cacheWrite: 0.12, input: 0.12, output: 0.36 }, name: "LingSante 3.1 Air VL", tiers: [], release: "2026-11-19" },
      "inference-net/schematron-v2-small": { cost: { cacheRead: 0.05, cacheWrite: 0.05, input: 0.05, output: 0.23 }, name: "Schematron V2 Small", tiers: [], release: "2026-04-16" },
      "inference-net/schematron-v2-turbo": { cost: { cacheRead: 0.03, cacheWrite: 0.03, input: 0.03, output: 0.15 }, name: "Schematron V2 Turbo", tiers: [], release: "2026-04-16" },
      "juice/juice-1": { cost: { cacheRead: 4, cacheWrite: 4, input: 4, output: 22 }, name: "Juice 1", tiers: [], release: "2026-12-04" },
      "kt/midm-k-3.0-pro": { cost: { cacheRead: 0.04, cacheWrite: 0.2, input: 0.2, output: 0.8 }, name: "Mi:dm K 3.0 Pro", tiers: [], release: "2026-11-05" },
      "liquid/lfm-2.5-24b-a2b": { cost: { cacheRead: 0.025, cacheWrite: 0.05, input: 0.05, output: 0.7 }, name: "LFM2.5-24B-A2B", tiers: [], release: "2026-10-13" },
      "liquid/lfm-3-1.7b": { cost: { cacheRead: 0.02, cacheWrite: 0.08, input: 0.08, output: 0.2 }, name: "LFM3-1.7B", tiers: [], release: "2026-10-27" },
      "liquid/lfm-3-1.7b:free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "LFM3-1.7B (free)", tiers: [], release: "2026-10-27" },
      "meta-llama/llama-3.1-70b-instruct": { cost: { cacheRead: 0.72, cacheWrite: 0.72, input: 0.72, output: 0.72 }, name: "Llama-3.1-70B-Instruct", tiers: [], release: "2024-07-23" },
      "meta-llama/llama-3.1-8b-instruct": { cost: { cacheRead: 0.02, cacheWrite: 0.02, input: 0.02, output: 0.04 }, name: "Llama-3.1-8B-Instruct", tiers: [], release: "2024-07-23" },
      "meta-llama/llama-3.2-3b-instruct": { cost: { cacheRead: 0.05, cacheWrite: 0.05, input: 0.05, output: 0.33 }, name: "Llama 3.2 3B Instruct", tiers: [], release: "2024-09-25" },
      "meta-llama/llama-3.3-70b-instruct": { cost: { cacheRead: 0.295, cacheWrite: 0.59, input: 0.59, output: 0.79 }, name: "Llama-3.3-70B-Instruct", tiers: [], release: "2024-12-06" },
      "meta-llama/llama-4-maverick": { cost: { cacheRead: 0.17, cacheWrite: 0.35, input: 0.35, output: 1 }, name: "Llama 4 Maverick", tiers: [], release: "2025-04-05" },
      "meta-llama/llama-4-scout": { cost: { cacheRead: 0.1, cacheWrite: 0.1, input: 0.1, output: 0.3 }, name: "Llama 4 Scout", tiers: [], release: "2025-04-05" },
      "meta-llama/llama-guard-4-12b": { cost: { cacheRead: 0.18, cacheWrite: 0.18, input: 0.18, output: 0.18 }, name: "Llama Guard 4 12B", tiers: [], release: "2025-04-29" },
      "meta/muse-ember": { cost: { cacheRead: 0.004, cacheWrite: 0.1, input: 0.1, output: 0.5 }, name: "Muse Ember", tiers: [], release: "2026-11-09" },
      "meta/muse-ember-1.1": { cost: { cacheRead: 0.002, cacheWrite: 0.07, input: 0.07, output: 0.35 }, name: "Muse Ember 1.1", tiers: [], release: "2026-12-08" },
      "meta/muse-glimmer-1.5": { cost: { cacheRead: 0.04, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "Muse Glimmer 1.5", tiers: [], release: "2026-12-18" },
      "meta/muse-glimmer-1.5:tee": { cost: { cacheRead: 0.039, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "Muse Glimmer 1.5 (TEE)", tiers: [], release: "2026-12-18" },
      "meta/muse-glimmer-30b": { cost: { cacheRead: 0.04, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "Muse Glimmer 30B", tiers: [], release: "2026-08-10" },
      "meta/muse-spark-1.1": { cost: { cacheRead: 0.15, cacheWrite: 1.25, input: 1.25, output: 4.25 }, name: "Muse Spark 1.1", tiers: [], release: "2026-04-08" },
      "meta/muse-spark-1.2": { cost: { cacheRead: 0.15, cacheWrite: 1.25, input: 1.25, output: 4.25 }, name: "Muse Spark 1.2", tiers: [], release: "2026-08-05" },
      "meta/muse-spark-1.3": { cost: { cacheRead: 0.15, cacheWrite: 1.25, input: 1.25, output: 4.25 }, name: "Muse Spark 1.3", tiers: [], release: "2026-09-02" },
      "meta/muse-spark-open": { cost: { cacheRead: 0.15, cacheWrite: 1.25, input: 1.25, output: 4.25 }, name: "Muse Spark Open", tiers: [], release: "2026-10-15" },
      "meta/muse-wonder": { cost: { cacheRead: 0.2, cacheWrite: 4, input: 4, output: 20 }, name: "Muse Wonder", tiers: [], release: "2026-10-12" },
      "microsoft/phi-4": { cost: { cacheRead: 0.07, cacheWrite: 0.07, input: 0.07, output: 0.14 }, name: "Phi-4", tiers: [], release: "2024-12-12" },
      "minimax/minimax-m2.5": { cost: { cacheRead: 0.06, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "MiniMax-M2.5", tiers: [], release: "2026-02-12" },
      "minimax/minimax-m2.7": { cost: { cacheRead: 0.6, cacheWrite: 0.6, input: 0.6, output: 1.8 }, name: "MiniMax-M2.7", tiers: [], release: "2026-03-18" },
      "minimax/minimax-m3": { cost: { cacheRead: 0.06, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "MiniMax-M3", tiers: [], release: "2026-06-01" },
      "minimax/minimax-m3.1-flash": { cost: { cacheRead: 0.0075, cacheWrite: 0.075, input: 0.075, output: 0.3 }, name: "MiniMax-M3.1-Flash", tiers: [], release: "2026-10-19" },
      "minimax/minimax-m4": { cost: { cacheRead: 0.05, cacheWrite: 0.8, input: 0.8, output: 3.1 }, name: "MiniMax-M4", tiers: [], release: "2026-12-03" },
      "mistralai/codestral-2508": { cost: { cacheRead: 0.03, cacheWrite: 0.3, input: 0.3, output: 0.9 }, name: "Codestral 25.08", tiers: [], release: "2025-07-30" },
      "mistralai/ministral-14b-2512": { cost: { cacheRead: 0.02, cacheWrite: 0.2, input: 0.2, output: 0.2 }, name: "Ministral 3 14B 2512", tiers: [], release: "2025-12-02" },
      "mistralai/ministral-3b-2512": { cost: { cacheRead: 0.01, cacheWrite: 0.1, input: 0.1, output: 0.1 }, name: "Ministral 3 3B 2512", tiers: [], release: "2025-12-02" },
      "mistralai/ministral-8b-2512": { cost: { cacheRead: 0.015, cacheWrite: 0.15, input: 0.15, output: 0.15 }, name: "Ministral 3 8B 2512", tiers: [], release: "2025-12-02" },
      "mistralai/mistral-5-flash": { cost: { cacheRead: 0.01, cacheWrite: 0.084, input: 0.084, output: 0.24 }, name: "Mistral 5 Flash", tiers: [], release: "2026-12-17" },
      "mistralai/mistral-5-nano": { cost: { cacheRead: 0.005, cacheWrite: 0.042, input: 0.042, output: 0.12 }, name: "Mistral 5 Nano", tiers: [], release: "2026-12-17" },
      "mistralai/mistral-large-2512": { cost: { cacheRead: 0.5, cacheWrite: 0.5, input: 0.5, output: 1.5 }, name: "Mistral Large 3", tiers: [], release: "2025-12-02" },
      "mistralai/mistral-large-4-0": { cost: { cacheRead: 0.07, cacheWrite: 0.7, input: 0.7, output: 2.1 }, name: "Mistral Large 4", tiers: [], release: "2026-10-05" },
      "mistralai/mistral-medium-3-5": { cost: { cacheRead: 1.5, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Mistral Medium 3.5", tiers: [], release: "2026-04-28" },
      "mistralai/mistral-nemo": { cost: { cacheRead: 0.029, cacheWrite: 0.029, input: 0.029, output: 0.03 }, name: "Mistral Nemo", tiers: [], release: "2024-07-18" },
      "mistralai/mistral-nemo:tee": { cost: { cacheRead: 0.015, cacheWrite: 0.03, input: 0.03, output: 0.03 }, name: "Mistral Nemo (TEE)", tiers: [], release: "2024-07-18" },
      "mistralai/mistral-small-24b-instruct-2501": { cost: { cacheRead: 0.05, cacheWrite: 0.05, input: 0.05, output: 0.08 }, name: "Mistral Small 3", tiers: [], release: "2025-01-30" },
      "mistralai/mistral-small-2603": { cost: { cacheRead: 0.015, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "Mistral Small 4", tiers: [], release: "2026-03-16" },
      "mistralai/mistral-small-3.1-24b-instruct": { cost: { cacheRead: 0.351, cacheWrite: 0.351, input: 0.351, output: 0.555 }, name: "Mistral Small 3.1 24B", tiers: [], release: "2025-03-17" },
      "mistralai/mistral-small-3.2-24b-instruct": { cost: { cacheRead: 0.075, cacheWrite: 0.075, input: 0.075, output: 0.2 }, name: "Mistral Small 3.2 24B", tiers: [], release: "2025-06-20" },
      "mistralai/pixtral-large-2502": { cost: { cacheRead: 2, cacheWrite: 2, input: 2, output: 6 }, name: "Pixtral Large (25.02)", tiers: [], release: "2025-04-08" },
      "mistralai/voxtral-small-24b-2507": { cost: { cacheRead: 0.01, cacheWrite: 0.1, input: 0.1, output: 0.3 }, name: "Voxtral Small 24B 2507", tiers: [], release: "2025-07-15" },
      "moonshotai/kimi-k2.5": { cost: { cacheRead: 0.1, cacheWrite: 0.6, input: 0.6, output: 3 }, name: "Kimi K2.5", tiers: [], release: "2026-01-27" },
      "moonshotai/kimi-k2.6": { cost: { cacheRead: 0.15, cacheWrite: 0.65, input: 0.65, output: 3.41 }, name: "Kimi K2.6", tiers: [], release: "2026-04-20" },
      "moonshotai/kimi-k2.7-code": { cost: { cacheRead: 0.15, cacheWrite: 0.63, input: 0.63, output: 3.5 }, name: "Kimi K2.7 Code", tiers: [], release: "2026-06-12" },
      "moonshotai/kimi-k3": { cost: { cacheRead: 0.182, cacheWrite: 0.192, input: 0.192, output: 15.9 }, name: "Kimi K3", tiers: [], release: "2026-07-16" },
      "moonshotai/kimi-k3.1-pro": { cost: { cacheRead: 0.15, cacheWrite: 0.3, input: 0.3, output: 8 }, name: "Kimi K3.1 Pro", tiers: [], release: "2026-10-23" },
      "moonshotai/kimi-k3.1-pro:tee": { cost: { cacheRead: 0.27, cacheWrite: 2.7, input: 2.7, output: 13.5 }, name: "Kimi K3.1 Pro (TEE)", tiers: [], release: "2026-10-23" },
      "moonshotai/kimi-k3.2-flash": { cost: { cacheRead: 0.006, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "Kimi K3.2 Flash", tiers: [], release: "2026-12-22" },
      "morph/morph-v3-fast": { cost: { cacheRead: 0.8, cacheWrite: 0.8, input: 0.8, output: 1.2 }, name: "Morph V3 Fast", tiers: [], release: "2025-07-07" },
      "morph/morph-v3-large": { cost: { cacheRead: 0.9, cacheWrite: 0.9, input: 0.9, output: 1.9 }, name: "Morph V3 Large", tiers: [], release: "2025-07-07" },
      "motif-technologies/motif-3": { cost: { cacheRead: 0.06, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "Motif 3", tiers: [], release: "2026-11-02" },
      "nex-agi/nex-ic": { cost: { cacheRead: 0.012, cacheWrite: 0.6, input: 0.6, output: 2.4 }, name: "Nex-IC", tiers: [], release: "2026-12-17" },
      "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Nemotron 3 Nano Omni (free)", tiers: [], release: "2026-04-28" },
      "nvidia/nemotron-3-super-120b-a12b": { cost: { cacheRead: 0.075, cacheWrite: 0.075, input: 0.075, output: 0.4 }, name: "Nemotron 3 Super 120B A12B", tiers: [], release: "2026-03-11" },
      "nvidia/nemotron-3-ultra-550b-a55b": { cost: { cacheRead: 0.06, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "Nemotron 3 Ultra 550B A55B", tiers: [], release: "2026-06-04" },
      "nvidia/nemotron-3-ultra-550b-a55b:free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Nemotron 3 Ultra (free)", tiers: [], release: "2026-06-04" },
      "nvidia/nemotron-3.5-lightning": { cost: { cacheRead: 0.01, cacheWrite: 0.05, input: 0.05, output: 0.16 }, name: "Nemotron 3.5 Lightning 30B A3B", tiers: [], release: "2026-08-11" },
      "nvidia/nemotron-3.5-lightning:free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Nemotron 3.5 Lightning (free)", tiers: [], release: "2026-08-11" },
      "nvidia/nemotron-3.5-super-vl": { cost: { cacheRead: 0.02, cacheWrite: 0.15, input: 0.15, output: 0.47 }, name: "Nemotron 3.5 Super VL", tiers: [], release: "2026-10-15" },
      "nvidia/nemotron-3.5-super-vl:free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Nemotron 3.5 Super VL (free)", tiers: [], release: "2026-10-15" },
      "openai/gpt-4.1": { cost: { cacheRead: 0.5, cacheWrite: 2, input: 2, output: 8 }, name: "GPT-4.1", tiers: [], release: "2025-04-14" },
      "openai/gpt-4.1-mini": { cost: { cacheRead: 0.1, cacheWrite: 0.4, input: 0.4, output: 1.6 }, name: "GPT-4.1 mini", tiers: [], release: "2025-04-14" },
      "openai/gpt-4.1-nano": { cost: { cacheRead: 0.03, cacheWrite: 0.1, input: 0.1, output: 0.4 }, name: "GPT-4.1 nano", tiers: [], release: "2025-04-14" },
      "openai/gpt-4o": { cost: { cacheRead: 1.25, cacheWrite: 2.5, input: 2.5, output: 10 }, name: "GPT-4o", tiers: [], release: "2024-05-13" },
      "openai/gpt-4o-2024-05-13": { cost: { cacheRead: 5, cacheWrite: 5, input: 5, output: 15 }, name: "GPT-4o (2024-05-13)", tiers: [], release: "2024-05-13" },
      "openai/gpt-4o-2024-08-06": { cost: { cacheRead: 1.25, cacheWrite: 2.5, input: 2.5, output: 10 }, name: "GPT-4o (2024-08-06)", tiers: [], release: "2024-08-06" },
      "openai/gpt-4o-2024-11-20": { cost: { cacheRead: 1.25, cacheWrite: 2.5, input: 2.5, output: 10 }, name: "GPT-4o (2024-11-20)", tiers: [], release: "2024-11-20" },
      "openai/gpt-4o-mini": { cost: { cacheRead: 0.075, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "GPT-4o mini", tiers: [], release: "2024-07-18" },
      "openai/gpt-4o-mini-2024-07-18": { cost: { cacheRead: 0.075, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "GPT-4o-mini (2024-07-18)", tiers: [], release: "2024-07-18" },
      "openai/gpt-5": { cost: { cacheRead: 0.125, cacheWrite: 1.25, input: 1.25, output: 10 }, name: "GPT-5", tiers: [], release: "2025-08-07" },
      "openai/gpt-5-mini": { cost: { cacheRead: 0.03, cacheWrite: 0.25, input: 0.25, output: 2 }, name: "GPT-5 Mini", tiers: [], release: "2025-08-07" },
      "openai/gpt-5-nano": { cost: { cacheRead: 0.01, cacheWrite: 0.05, input: 0.05, output: 0.4 }, name: "GPT-5 Nano", tiers: [], release: "2025-08-07" },
      "openai/gpt-5.1": { cost: { cacheRead: 0.125, cacheWrite: 1.25, input: 1.25, output: 10 }, name: "GPT-5.1", tiers: [], release: "2025-11-13" },
      "openai/gpt-5.1-codex": { cost: { cacheRead: 0.13, cacheWrite: 1.25, input: 1.25, output: 10 }, name: "GPT-5.1 Codex", tiers: [], release: "2025-11-13" },
      "openai/gpt-5.1-codex-max": { cost: { cacheRead: 0.125, cacheWrite: 1.25, input: 1.25, output: 10 }, name: "GPT-5.1 Codex Max", tiers: [], release: "2025-11-13" },
      "openai/gpt-5.1-codex-mini": { cost: { cacheRead: 0.03, cacheWrite: 0.25, input: 0.25, output: 2 }, name: "GPT-5.1 Codex mini", tiers: [], release: "2025-11-13" },
      "openai/gpt-5.2": { cost: { cacheRead: 0.175, cacheWrite: 1.75, input: 1.75, output: 14 }, name: "GPT-5.2", tiers: [], release: "2025-12-11" },
      "openai/gpt-5.2-codex": { cost: { cacheRead: 0.175, cacheWrite: 1.75, input: 1.75, output: 14 }, name: "GPT-5.2 Codex", tiers: [], release: "2025-12-11" },
      "openai/gpt-5.2-pro": { cost: { cacheRead: 21, cacheWrite: 21, input: 21, output: 168 }, name: "GPT-5.2 Pro", tiers: [], release: "2025-12-11" },
      "openai/gpt-5.3-codex": { cost: { cacheRead: 0.175, cacheWrite: 1.75, input: 1.75, output: 14 }, name: "GPT-5.3 Codex", tiers: [], release: "2026-02-05" },
      "openai/gpt-5.4": { cost: { cacheRead: 0.25, cacheWrite: 2.5, input: 2.5, output: 15 }, name: "GPT-5.4", tiers: [{ cost: { cacheRead: 0.5, cacheWrite: 5, input: 5, output: 22.5 }, minContext: 272000 }], release: "2026-03-05" },
      "openai/gpt-5.4-image-2": { cost: { cacheRead: 2, cacheWrite: 8, input: 8, output: 15 }, name: "GPT-5.4 Image 2", tiers: [], release: "2026-04-21" },
      "openai/gpt-5.4-mini": { cost: { cacheRead: 0.075, cacheWrite: 0.75, input: 0.75, output: 4.5 }, name: "GPT-5.4 mini", tiers: [], release: "2026-03-17" },
      "openai/gpt-5.4-nano": { cost: { cacheRead: 0.02, cacheWrite: 0.2, input: 0.2, output: 1.25 }, name: "GPT-5.4 nano", tiers: [], release: "2026-03-17" },
      "openai/gpt-5.4-pro": { cost: { cacheRead: 30, cacheWrite: 30, input: 30, output: 180 }, name: "GPT-5.4 Pro", tiers: [{ cost: { cacheRead: 60, cacheWrite: 60, input: 60, output: 270 }, minContext: 272000 }], release: "2026-03-05" },
      "openai/gpt-5.5": { cost: { cacheRead: 0.5, cacheWrite: 5, input: 5, output: 30 }, name: "GPT-5.5", tiers: [{ cost: { cacheRead: 1, cacheWrite: 10, input: 10, output: 45 }, minContext: 272000 }], release: "2026-04-23" },
      "openai/gpt-5.5-pro": { cost: { cacheRead: 30, cacheWrite: 30, input: 30, output: 180 }, name: "GPT-5.5 Pro", tiers: [{ cost: { cacheRead: 60, cacheWrite: 60, input: 60, output: 270 }, minContext: 272000 }], release: "2026-04-23" },
      "openai/gpt-5.6-luna": { cost: { cacheRead: 0.02, cacheWrite: 0.25, input: 0.2, output: 1.2 }, name: "GPT-5.6 Luna", tiers: [{ cost: { cacheRead: 0.04, cacheWrite: 0.5, input: 0.4, output: 1.8 }, minContext: 272000 }], release: "2026-07-09" },
      "openai/gpt-5.6-luna-pro": { cost: { cacheRead: 0.02, cacheWrite: 0.25, input: 0.2, output: 1.2 }, name: "GPT-5.6 Luna Pro", tiers: [{ cost: { cacheRead: 0.04, cacheWrite: 0.5, input: 0.4, output: 1.8 }, minContext: 272000 }], release: "2026-07-09" },
      "openai/gpt-5.6-sol": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 30 }, name: "GPT-5.6 Sol", tiers: [{ cost: { cacheRead: 1, cacheWrite: 12.5, input: 10, output: 45 }, minContext: 272000 }], release: "2026-07-09" },
      "openai/gpt-5.6-sol-pro": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 30 }, name: "GPT-5.6 Sol Pro", tiers: [{ cost: { cacheRead: 1, cacheWrite: 12.5, input: 10, output: 45 }, minContext: 272000 }], release: "2026-07-09" },
      "openai/gpt-5.6-terra": { cost: { cacheRead: 0.2, cacheWrite: 2.5, input: 2, output: 12 }, name: "GPT-5.6 Terra", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 5, input: 4, output: 18 }, minContext: 272000 }], release: "2026-07-09" },
      "openai/gpt-5.6-terra-pro": { cost: { cacheRead: 0.2, cacheWrite: 2.5, input: 2, output: 12 }, name: "GPT-5.6 Terra Pro", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 5, input: 4, output: 18 }, minContext: 272000 }], release: "2026-07-09" },
      "openai/gpt-6-astra": { cost: { cacheRead: 1, cacheWrite: 12.5, input: 10, output: 50 }, name: "GPT-6 Astra", tiers: [{ cost: { cacheRead: 2, cacheWrite: 25, input: 20, output: 75 }, minContext: 272000 }], release: "2026-09-04" },
      "openai/gpt-6-astra-pro": { cost: { cacheRead: 1, cacheWrite: 12.5, input: 10, output: 50 }, name: "GPT-6 Astra Pro", tiers: [{ cost: { cacheRead: 2, cacheWrite: 25, input: 20, output: 75 }, minContext: 272000 }], release: "2026-09-04" },
      "openai/gpt-6-luna": { cost: { cacheRead: 0.01, cacheWrite: 0.125, input: 0.1, output: 0.5 }, name: "GPT-6 Luna", tiers: [{ cost: { cacheRead: 0.02, cacheWrite: 0.25, input: 0.2, output: 0.75 }, minContext: 272000 }], release: "2026-09-22" },
      "openai/gpt-6-luna-pro": { cost: { cacheRead: 0.01, cacheWrite: 0.125, input: 0.1, output: 0.5 }, name: "GPT-6 Luna Pro", tiers: [{ cost: { cacheRead: 0.02, cacheWrite: 0.25, input: 0.2, output: 0.75 }, minContext: 272000 }], release: "2026-09-22" },
      "openai/gpt-6-sol": { cost: { cacheRead: 0.2, cacheWrite: 2.5, input: 2, output: 10 }, name: "GPT-6 Sol", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 5, input: 4, output: 15 }, minContext: 272000 }], release: "2026-09-22" },
      "openai/gpt-6-sol-pro": { cost: { cacheRead: 0.2, cacheWrite: 2.5, input: 2, output: 10 }, name: "GPT-6 Sol Pro", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 5, input: 4, output: 15 }, minContext: 272000 }], release: "2026-09-22" },
      "openai/gpt-6.1-sol": { cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 10 }, name: "GPT-6.1 Sol", tiers: [{ cost: { cacheRead: 0.2, cacheWrite: 5, input: 4, output: 15 }, minContext: 272000 }], release: "2026-09-29" },
      "openai/gpt-6.1-sol-pro": { cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 10 }, name: "GPT-6.1 Sol Pro", tiers: [{ cost: { cacheRead: 0.2, cacheWrite: 5, input: 4, output: 15 }, minContext: 272000 }], release: "2026-09-29" },
      "openai/gpt-6.1-terra": { cost: { cacheRead: 0.05, cacheWrite: 1.25, input: 1, output: 5 }, name: "GPT-6.1 Terra", tiers: [{ cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 7.5 }, minContext: 272000 }], release: "2026-10-26" },
      "openai/gpt-6.1-terra-pro": { cost: { cacheRead: 0.05, cacheWrite: 1.25, input: 1, output: 5 }, name: "GPT-6.1 Terra Pro", tiers: [{ cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 7.5 }, minContext: 272000 }], release: "2026-10-26" },
      "openai/gpt-6.2-astra": { cost: { cacheRead: 0.4, cacheWrite: 10, input: 8, output: 40 }, name: "GPT-6.2 Astra", tiers: [{ cost: { cacheRead: 0.8, cacheWrite: 20, input: 16, output: 60 }, minContext: 272000 }], release: "2026-11-17" },
      "openai/gpt-6.2-astra-pro": { cost: { cacheRead: 0.4, cacheWrite: 10, input: 8, output: 40 }, name: "GPT-6.2 Astra Pro", tiers: [{ cost: { cacheRead: 0.8, cacheWrite: 20, input: 16, output: 60 }, minContext: 272000 }], release: "2026-11-17" },
      "openai/gpt-6.2-sol": { cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 10 }, name: "GPT-6.2 Sol", tiers: [{ cost: { cacheRead: 0.2, cacheWrite: 5, input: 4, output: 15 }, minContext: 272000 }], release: "2026-11-17" },
      "openai/gpt-6.2-sol-pro": { cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 10 }, name: "GPT-6.2 Sol Pro", tiers: [{ cost: { cacheRead: 0.2, cacheWrite: 5, input: 4, output: 15 }, minContext: 272000 }], release: "2026-11-17" },
      "openai/gpt-6.3-astra": { cost: { cacheRead: 0.4, cacheWrite: 10, input: 8, output: 40 }, name: "GPT-6.3 Astra", tiers: [{ cost: { cacheRead: 0.8, cacheWrite: 20, input: 16, output: 60 }, minContext: 272000 }], release: "2026-12-11" },
      "openai/gpt-audio": { cost: { cacheRead: 2.5, cacheWrite: 2.5, input: 2.5, output: 10 }, name: "GPT-Audio", tiers: [], release: "2025-08-28" },
      "openai/gpt-audio-mini": { cost: { cacheRead: 0.6, cacheWrite: 0.6, input: 0.6, output: 2.4 }, name: "GPT-Audio Mini", tiers: [], release: "2025-10-06" },
      "openai/gpt-chat-latest": { cost: { cacheRead: 0.5, cacheWrite: 5, input: 5, output: 30 }, name: "GPT Chat Latest", tiers: [], release: "2026-05-05" },
      "openai/gpt-oss-120b": { cost: { cacheRead: 0.09, cacheWrite: 0.09, input: 0.09, output: 0.36 }, name: "GPT OSS 120B", tiers: [], release: "2025-08-05" },
      "openai/gpt-oss-120b:tee": { cost: { cacheRead: 0.042, cacheWrite: 0.12, input: 0.12, output: 0.5 }, name: "gpt-oss-120b (TEE)", tiers: [], release: "2025-08-05" },
      "openai/gpt-oss-20b": { cost: { cacheRead: 0.03, cacheWrite: 0.03, input: 0.03, output: 0.13 }, name: "GPT OSS 20B", tiers: [], release: "2025-08-05" },
      "openai/gpt-oss-safeguard-20b": { cost: { cacheRead: 0.09, cacheWrite: 0.17, input: 0.17, output: 0.36 }, name: "GPT OSS Safeguard 20B", tiers: [], release: "2025-10-29" },
      "openrouter/free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Free Models Router", tiers: [], release: "2026-02-01" },
      "particle-ai/particle-1": { cost: { cacheRead: 0.03, cacheWrite: 0.07, input: 0.07, output: 0.5 }, name: "Particle-1", tiers: [], release: "2026-10-28" },
      "particle-ai/particle-1:free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Particle-1 (free)", tiers: [], release: "2026-10-28" },
      "perceptron/perceptron-mk1": { cost: { cacheRead: 0.15, cacheWrite: 0.15, input: 0.15, output: 1.5 }, name: "Perceptron Mk1", tiers: [], release: "2026-05-12" },
      "perceptron/perceptron-mk1.5": { cost: { cacheRead: 0.15, cacheWrite: 0.15, input: 0.15, output: 1.5 }, name: "Perceptron Mk1.5", tiers: [], release: "2026-09-25" },
      "perplexity/sonar": { cost: { cacheRead: 1, cacheWrite: 1, input: 1, output: 1 }, name: "Sonar", tiers: [], release: "2025-01-27" },
      "perplexity/sonar-deep-research": { cost: { cacheRead: 2, cacheWrite: 2, input: 2, output: 8 }, name: "Sonar Deep Research", tiers: [], release: "2025-03-07" },
      "perplexity/sonar-pro": { cost: { cacheRead: 3, cacheWrite: 3, input: 3, output: 15 }, name: "Sonar Pro", tiers: [], release: "2025-03-07" },
      "perplexity/sonar-pro-search": { cost: { cacheRead: 3, cacheWrite: 3, input: 3, output: 15 }, name: "Sonar Pro Search", tiers: [], release: "2025-10-30" },
      "perplexity/sonar-reasoning-pro": { cost: { cacheRead: 2, cacheWrite: 2, input: 2, output: 8 }, name: "Sonar Reasoning Pro", tiers: [], release: "2025-03-07" },
      "prime-intellect/intellect-4": { cost: { cacheRead: 0.01, cacheWrite: 0.1, input: 0.1, output: 0.4 }, name: "INTELLECT-4", tiers: [], release: "2026-12-19" },
      "prime-intellect/intellect-4:free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "INTELLECT-4 (free)", tiers: [], release: "2026-12-19" },
      "prism-ml/ternary-bonsai-2-27b": { cost: { cacheRead: 0.0375, cacheWrite: 0.075, input: 0.075, output: 0.5 }, name: "Ternary Bonsai 2 27B", tiers: [], release: "2026-09-18" },
      "prism-ml/ternary-bonsai-2-9b": { cost: { cacheRead: 0.04, cacheWrite: 0.08, input: 0.08, output: 0.13 }, name: "Ternary Bonsai 2 9B", tiers: [], release: "2026-10-16" },
      "qwen/qwen-2.5-72b-instruct": { cost: { cacheRead: 0.36, cacheWrite: 0.36, input: 0.36, output: 0.4 }, name: "Qwen2.5 72B Instruct", tiers: [], release: "2024-09-19" },
      "qwen/qwen-2.5-coder-32b-instruct": { cost: { cacheRead: 0.66, cacheWrite: 0.66, input: 0.66, output: 1 }, name: "Qwen2.5-Coder-32B-Instruct", tiers: [], release: "2024-11-12" },
      "qwen/qwen-plus": { cost: { cacheRead: 0.052, cacheWrite: 0.325, input: 0.26, output: 0.78 }, name: "Qwen Plus", tiers: [{ cost: { cacheRead: 0.156, cacheWrite: 0.975, input: 0.78, output: 2.34 }, minContext: 256000 }], release: "2024-01-25" },
      "qwen/qwen2.5-vl-72b-instruct": { cost: { cacheRead: 0.4, cacheWrite: 0.8, input: 0.8, output: 1 }, name: "Qwen2.5-VL 72B Instruct", tiers: [], release: "2025-01-26" },
      "qwen/qwen3-14b": { cost: { cacheRead: 0.12, cacheWrite: 0.12, input: 0.12, output: 0.24 }, name: "Qwen3 14B", tiers: [], release: "2025-04-28" },
      "qwen/qwen3-235b-a22b-2507": { cost: { cacheRead: 0.05, cacheWrite: 0.14, input: 0.14, output: 0.8 }, name: "Qwen3 235B A22B Instruct 2507", tiers: [], release: "2025-07-21" },
      "qwen/qwen3-30b-a3b": { cost: { cacheRead: 0.12, cacheWrite: 0.12, input: 0.12, output: 0.5 }, name: "Qwen3 30B A3B", tiers: [], release: "2025-04-28" },
      "qwen/qwen3-30b-a3b-instruct-2507": { cost: { cacheRead: 0.09, cacheWrite: 0.09, input: 0.09, output: 0.3 }, name: "Qwen3 30B-A3B Instruct 2507", tiers: [], release: "2025-07-28" },
      "qwen/qwen3-30b-a3b-instruct-2507:tee": { cost: { cacheRead: 0.05, cacheWrite: 0.1, input: 0.1, output: 0.32 }, name: "Qwen3 30B A3B Instruct 2507 (TEE)", tiers: [], release: "2025-07-28" },
      "qwen/qwen3-32b": { cost: { cacheRead: 0.08, cacheWrite: 0.08, input: 0.08, output: 0.28 }, name: "Qwen3 32B", tiers: [], release: "2025-04-28" },
      "qwen/qwen3-coder": { cost: { cacheRead: 0.1, cacheWrite: 0.3, input: 0.3, output: 1 }, name: "Qwen3 Coder 480B A35B", tiers: [], release: "2025-07-22" },
      "qwen/qwen3-coder-30b-a3b-instruct": { cost: { cacheRead: 0.07, cacheWrite: 0.07, input: 0.07, output: 0.28 }, name: "Qwen3-Coder 30B-A3B Instruct", tiers: [], release: "2025-07-31" },
      "qwen/qwen3-coder-flash": { cost: { cacheRead: 0.039, cacheWrite: 0.24375, input: 0.195, output: 0.975 }, name: "Qwen3 Coder Flash", tiers: [{ cost: { cacheRead: 0.065, cacheWrite: 0.40625, input: 0.325, output: 1.625 }, minContext: 32000 }, { cost: { cacheRead: 0.104, cacheWrite: 0.65, input: 0.52, output: 2.6 }, minContext: 128000 }], release: "2025-07-28" },
      "qwen/qwen3-coder-next": { cost: { cacheRead: 0.07, cacheWrite: 0.12, input: 0.12, output: 0.8 }, name: "Qwen3 Coder Next", tiers: [], release: "2026-02-03" },
      "qwen/qwen3-coder-next:tee": { cost: { cacheRead: 0.0495, cacheWrite: 0.11, input: 0.11, output: 0.8 }, name: "Qwen3 Coder Next (TEE)", tiers: [], release: "2026-02-03" },
      "qwen/qwen3-next-80b-a3b-instruct": { cost: { cacheRead: 0.09, cacheWrite: 0.09, input: 0.09, output: 1.1 }, name: "Qwen3-Next 80B-A3B Instruct", tiers: [], release: "2025-09" },
      "qwen/qwen3-vl-235b-a22b-instruct": { cost: { cacheRead: 0.1, cacheWrite: 0.21, input: 0.21, output: 1.9 }, name: "Qwen3 VL 235B A22B Instruct", tiers: [], release: "2025-09-23" },
      "qwen/qwen3-vl-30b-a3b-instruct": { cost: { cacheRead: 0.15, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "Qwen3 VL 30B A3B Instruct", tiers: [], release: "2025-10-04" },
      "qwen/qwen3-vl-30b-a3b-instruct:tee": { cost: { cacheRead: 0.085, cacheWrite: 0.17, input: 0.17, output: 0.65 }, name: "Qwen3 VL 30B A3B Instruct (TEE)", tiers: [], release: "2025-10-04" },
      "qwen/qwen3-vl-8b-instruct": { cost: { cacheRead: 0.12, cacheWrite: 0.25, input: 0.25, output: 0.75 }, name: "Qwen3 VL 8B Instruct", tiers: [], release: "2025-10-15" },
      "qwen/qwen3.5-122b-a10b": { cost: { cacheRead: 0.26, cacheWrite: 0.26, input: 0.26, output: 2.08 }, name: "Qwen3.5 122B-A10B", tiers: [], release: "2026-02-23" },
      "qwen/qwen3.5-27b": { cost: { cacheRead: 0.26, cacheWrite: 0.26, input: 0.26, output: 2.6 }, name: "Qwen3.5 27B", tiers: [], release: "2026-02-23" },
      "qwen/qwen3.5-27b:tee": { cost: { cacheRead: 0.05625, cacheWrite: 0.225, input: 0.225, output: 1.88 }, name: "Qwen3.5-27B (TEE)", tiers: [], release: "2026-02-23" },
      "qwen/qwen3.5-35b-a3b": { cost: { cacheRead: 0.05, cacheWrite: 0.14, input: 0.14, output: 1 }, name: "Qwen3.5 35B-A3B", tiers: [], release: "2026-02-23" },
      "qwen/qwen3.5-397b-a17b": { cost: { cacheRead: 0.3, cacheWrite: 0.5, input: 0.5, output: 3.6 }, name: "Qwen3.5 397B-A17B", tiers: [], release: "2026-02-15" },
      "qwen/qwen3.5-9b": { cost: { cacheRead: 0.0765, cacheWrite: 0.085, input: 0.085, output: 0.125 }, name: "Qwen3.5 9B", tiers: [], release: "2026-02-23" },
      "qwen/qwen3.5-flash-02-23": { cost: { cacheRead: 0.065, cacheWrite: 0.065, input: 0.065, output: 0.26 }, name: "Qwen3.5-Flash", tiers: [], release: "2026-02-25" },
      "qwen/qwen3.5-plus-02-15": { cost: { cacheRead: 0.26, cacheWrite: 0.26, input: 0.26, output: 1.56 }, name: "Qwen3.5 Plus 2026-02-15", tiers: [{ cost: { cacheRead: 0.325, cacheWrite: 0.325, input: 0.325, output: 1.95 }, minContext: 256000 }], release: "2026-02-16" },
      "qwen/qwen3.5-plus-20260420": { cost: { cacheRead: 0.03, cacheWrite: 0.375, input: 0.3, output: 1.8 }, name: "Qwen3.5 Plus 2026-04-20", tiers: [{ cost: { cacheRead: 0.0375, cacheWrite: 0.46875, input: 0.375, output: 2.25 }, minContext: 256000 }], release: "2026-04-27" },
      "qwen/qwen3.6-27b": { cost: { cacheRead: 0.1, cacheWrite: 0.45, input: 0.45, output: 3.2 }, name: "Qwen3.6 27B", tiers: [], release: "2026-04-22" },
      "qwen/qwen3.6-27b:tee": { cost: { cacheRead: 0.1178, cacheWrite: 0.31, input: 0.31, output: 3.04 }, name: "Qwen3.6 27B (TEE)", tiers: [], release: "2026-04-22" },
      "qwen/qwen3.6-35b-a3b": { cost: { cacheRead: 0.108, cacheWrite: 0.12, input: 0.12, output: 0.9 }, name: "Qwen3.6 35B-A3B", tiers: [], release: "2026-04-17" },
      "qwen/qwen3.6-flash": { cost: { cacheRead: 0.01875, cacheWrite: 0.234375, input: 0.1875, output: 1.125 }, name: "Qwen3.6 Flash", tiers: [{ cost: { cacheRead: 0.075, cacheWrite: 0.9375, input: 0.75, output: 3 }, minContext: 256000 }], release: "2026-04-27" },
      "qwen/qwen3.6-plus": { cost: { cacheRead: 0.0325, cacheWrite: 0.40625, input: 0.325, output: 1.95 }, name: "Qwen3.6 Plus", tiers: [{ cost: { cacheRead: 0.13, cacheWrite: 1.625, input: 1.3, output: 3.9 }, minContext: 256000 }], release: "2026-04-02" },
      "qwen/qwen3.7-flash": { cost: { cacheRead: 0.006, cacheWrite: 0.038, input: 0.03, output: 0.13 }, name: "Qwen3.7 Flash", tiers: [{ cost: { cacheRead: 0.02, cacheWrite: 0.125, input: 0.1, output: 0.4 }, minContext: 32000 }, { cost: { cacheRead: 0.04, cacheWrite: 0.25, input: 0.2, output: 0.8 }, minContext: 256000 }], release: "2026-07-15" },
      "qwen/qwen3.7-max": { cost: { cacheRead: 0.295, cacheWrite: 1.84375, input: 1.475, output: 4.425 }, name: "Qwen3.7 Max", tiers: [], release: "2026-05-21" },
      "qwen/qwen3.7-plus": { cost: { cacheRead: 0.064, cacheWrite: 0.4, input: 0.32, output: 1.28 }, name: "Qwen3.7 Plus", tiers: [{ cost: { cacheRead: 0.192, cacheWrite: 1.2, input: 0.96, output: 3.84 }, minContext: 256000 }], release: "2026-06-02" },
      "qwen/qwen3.8-2.4t-a95b": { cost: { cacheRead: 0.25, cacheWrite: 2, input: 2, output: 6 }, name: "Qwen3.8 2.4T A95B", tiers: [], release: "2026-08-12" },
      "qwen/qwen3.8-27b": { cost: { cacheRead: 0.059, cacheWrite: 0.06, input: 0.06, output: 1.96 }, name: "Qwen3.8 27B", tiers: [], release: "2026-08-14" },
      "qwen/qwen3.8-27b:tee": { cost: { cacheRead: 0.01632, cacheWrite: 0.04, input: 0.04, output: 1.25 }, name: "Qwen3.8 27B (TEE)", tiers: [], release: "2026-08-14" },
      "qwen/qwen3.8-flash": { cost: { cacheRead: 0.016, cacheWrite: 0.2, input: 0.15, output: 0.47 }, name: "Qwen3.8 Flash", tiers: [], release: "2026-08-26" },
      "qwen/qwen3.8-max-0902": { cost: { cacheRead: 0.25, cacheWrite: 2.5, input: 2, output: 6 }, name: "Qwen3.8 Max 0902", tiers: [], release: "2026-09-02" },
      "qwen/qwen3.8-max-prime": { cost: { cacheRead: 0.5, cacheWrite: 4, input: 4, output: 12 }, name: "Qwen 3.8 Max Prime", tiers: [], release: "2026-09-23" },
      "qwen/qwen3.8-omni-flash": { cost: { cacheRead: 0.016, cacheWrite: 0.15, input: 0.15, output: 0.47 }, name: "Qwen3.8 Omni Flash", tiers: [], release: "2026-09-17" },
      "qwen/qwen4-35b-a3b": { cost: { cacheRead: 0.02, cacheWrite: 0.02, input: 0.02, output: 0.15 }, name: "Qwen4 35B-A3B", tiers: [], release: "2026-12-04" },
      "qwen/qwen4-35b-a3b:tee": { cost: { cacheRead: 0.00145, cacheWrite: 0.029, input: 0.029, output: 0.175 }, name: "Qwen4 35B A3B (TEE)", tiers: [], release: "2026-12-04" },
      "qwen/qwen4-max": { cost: { cacheRead: 0.07125, cacheWrite: 1.78125, input: 1.425, output: 4.275 }, name: "Qwen4 Max", tiers: [], release: "2026-11-16" },
      "radixark/daisyrose-27b": { cost: { cacheRead: 0.05, cacheWrite: 0.2, input: 0.2, output: 2.5 }, name: "DaisyRose-27B", tiers: [], release: "2026-11-18" },
      "recursive/flint-v1.1:free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Flint 1.1 (free)", tiers: [], release: "2026-12-02" },
      "reflection/beam-1.0-501b-a23b": { cost: { cacheRead: 0.015, cacheWrite: 0.125, input: 0.125, output: 0.4 }, name: "Beam 1.0 501B A23B", tiers: [], release: "2026-10-05" },
      "rekaai/reka-edge": { cost: { cacheRead: 0.1, cacheWrite: 0.1, input: 0.1, output: 0.1 }, name: "Reka Edge", tiers: [], release: "2026-03-11" },
      "rekaai/reka-flash-3": { cost: { cacheRead: 0.1, cacheWrite: 0.1, input: 0.1, output: 0.2 }, name: "Reka Flash 3", tiers: [], release: "2025-03-10" },
      "relace/relace-apply-3": { cost: { cacheRead: 0.85, cacheWrite: 0.85, input: 0.85, output: 1.25 }, name: "Relace Apply 3", tiers: [], release: "2025-09-26" },
      "relace/relace-search": { cost: { cacheRead: 1, cacheWrite: 1, input: 1, output: 3 }, name: "Relace Search", tiers: [], release: "2025-12-08" },
      "ricursiveai/ripple-65b-preview": { cost: { cacheRead: 0.02, cacheWrite: 0.2, input: 0.2, output: 0.6 }, name: "Ripple 65B Preview", tiers: [], release: "2026-11-04" },
      "sakana/fugu-max": { cost: { cacheRead: 0.25, cacheWrite: 2, input: 2, output: 6 }, name: "Fugu Max", tiers: [], release: "2026-09-11" },
      "sakana/fugu-ultra": { cost: { cacheRead: 0.5, cacheWrite: 5, input: 5, output: 30 }, name: "Fugu Ultra", tiers: [{ cost: { cacheRead: 1, cacheWrite: 10, input: 10, output: 45 }, minContext: 272000 }], release: "2026-06-15" },
      "sakana/fugu-ultra-v2": { cost: { cacheRead: 0.5, cacheWrite: 5, input: 5, output: 30 }, name: "Fugu Ultra v2", tiers: [{ cost: { cacheRead: 1, cacheWrite: 10, input: 10, output: 45 }, minContext: 272000 }], release: "2026-09-11" },
      "sakana/sakana-namazu": { cost: { cacheRead: 0.3, cacheWrite: 1.9, input: 1.9, output: 6 }, name: "Sakana Namazu", tiers: [], release: "2026-08-03" },
      "sao10k/l3-lunaris-8b": { cost: { cacheRead: 0.04, cacheWrite: 0.04, input: 0.04, output: 0.05 }, name: "Llama 3 8B Lunaris", tiers: [], release: "2024-08-13" },
      "scaledown/extract": { cost: { cacheRead: 0.04, cacheWrite: 0.04, input: 0.04, output: 0 }, name: "Extract", tiers: [], release: "2026-10-13" },
      "scaledown/summarize": { cost: { cacheRead: 0.04, cacheWrite: 0.04, input: 0.04, output: 0 }, name: "Summarize", tiers: [], release: "2026-10-13" },
      "scaledown/toolcall-fast": { cost: { cacheRead: 0.04, cacheWrite: 0.04, input: 0.04, output: 0 }, name: "Toolcall Fast", tiers: [], release: "2026-12-15" },
      "scaledown/toolcall:free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Toolcall (free)", tiers: [], release: "2026-12-01" },
      "stepfun/step-3.7-flash": { cost: { cacheRead: 0.04, cacheWrite: 0.2, input: 0.2, output: 1.15 }, name: "Step 3.7 Flash", tiers: [], release: "2026-05-29" },
      "stepfun/step-5": { cost: { cacheRead: 0.1, cacheWrite: 1, input: 1, output: 2.7 }, name: "Step 5", tiers: [], release: "2026-12-01" },
      "subquadratic/subq-savant-1.5": { cost: { cacheRead: 0.005, cacheWrite: 0.05, input: 0.05, output: 0.25 }, name: "SubQ Savant 1.5", tiers: [], release: "2026-12-21" },
      "tencent/hy-mt2-1.8b": { cost: { cacheRead: 0.044, cacheWrite: 0.044, input: 0.044, output: 0.177 }, name: "Hy-MT2-1.8B", tiers: [], release: "2026-05-21" },
      "tencent/hy-mt2-30b-a3b": { cost: { cacheRead: 0.074, cacheWrite: 0.074, input: 0.074, output: 0.295 }, name: "Hy-MT2-30B-A3B", tiers: [], release: "2026-05-21" },
      "tencent/hy-mt2-7b": { cost: { cacheRead: 0.074, cacheWrite: 0.074, input: 0.074, output: 0.295 }, name: "Hy-MT2-7B", tiers: [], release: "2026-05-21" },
      "tencent/hy4": { cost: { cacheRead: 0.021, cacheWrite: 0.417, input: 0.417, output: 1.2505 }, name: "Hy4", tiers: [], release: "2026-11-04" },
      "tencent/hy4-flash": { cost: { cacheRead: 0.0015, cacheWrite: 0.035, input: 0.035, output: 0.1405 }, name: "Hy4 flash", tiers: [], release: "2026-11-16" },
      "tencent/hy4.1-flash": { cost: { cacheRead: 0.0015, cacheWrite: 0.035, input: 0.035, output: 0.1405 }, name: "Hy4.1 flash", tiers: [], release: "2026-12-24" },
      "tencent/hy4.1-flash:tee": { cost: { cacheRead: 0.06, cacheWrite: 0.6, input: 0.6, output: 2.4 }, name: "Hy4.1 flash (TEE)", tiers: [], release: "2026-12-24" },
      "thedrummer/cydonia-24b-v4.1": { cost: { cacheRead: 0.15, cacheWrite: 0.3, input: 0.3, output: 0.5 }, name: "Cydonia 24B V4.1", tiers: [], release: "2025-09-27" },
      "thedrummer/skyfall-36b-v2": { cost: { cacheRead: 0.25, cacheWrite: 0.55, input: 0.55, output: 0.8 }, name: "Skyfall 36B V2", tiers: [], release: "2025-03-10" },
      "thedrummer/unslopnemo-12b": { cost: { cacheRead: 0.4, cacheWrite: 0.4, input: 0.4, output: 0.4 }, name: "UnslopNemo 12B", tiers: [], release: "2024-11-08" },
      "thinkingmachines/inkling": { cost: { cacheRead: 0.27, cacheWrite: 1.2, input: 1.2, output: 5 }, name: "Inkling", tiers: [], release: "2026-07-15" },
      "thinkingmachines/inkling-2-mini": { cost: { cacheRead: 0.01176, cacheWrite: 0.02475, input: 0.02475, output: 0.099 }, name: "Inkling 2 Mini", tiers: [], release: "2026-11-20" },
      "thinkingmachines/inkling-2-mini:tee": { cost: { cacheRead: 0.02838, cacheWrite: 0.06, input: 0.06, output: 0.24 }, name: "Inkling 2 Mini (TEE)", tiers: [], release: "2026-11-20" },
      "thinkingmachines/inkling-2-small": { cost: { cacheRead: 0.03, cacheWrite: 0.15, input: 0.15, output: 0.5 }, name: "Inkling 2 Small", tiers: [], release: "2026-11-05" },
      "thinkingmachines/inkling-2-small:tee": { cost: { cacheRead: 0.03, cacheWrite: 0.3, input: 0.3, output: 1 }, name: "Inkling 2 Small (TEE)", tiers: [], release: "2026-11-05" },
      "tngtech/deepseek-r1t2-chimera": { cost: { cacheRead: 0.02, cacheWrite: 1, input: 1, output: 2.625 }, name: "DeepSeek R1T2 Chimera", tiers: [], release: "2025-07-02" },
      "upstage/solar-mini-4-5": { cost: { cacheRead: 0.003, cacheWrite: 0.03, input: 0.03, output: 0.12 }, name: "Solar Mini 4.5", tiers: [], release: "2026-12-03" },
      "upstage/solar-pro-4-contributor": { cost: { cacheRead: 0.018, cacheWrite: 0.09, input: 0.09, output: 0.36 }, name: "Solar Pro 4 Contributor", tiers: [], release: "2026-11-24" },
      "upstage/solar-pro4": { cost: { cacheRead: 0.03, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "Solar Pro 4", tiers: [], release: "2026-08-06" },
      "writer/palmyra-x5": { cost: { cacheRead: 0.6, cacheWrite: 0.6, input: 0.6, output: 6 }, name: "Palmyra X5", tiers: [], release: "2025-04-28" },
      "x-ai/grok-4.20": { cost: { cacheRead: 0.2, cacheWrite: 1.25, input: 1.25, output: 2.5 }, name: "Grok 4.20", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 2.5, input: 2.5, output: 5 }, minContext: 200000 }], release: "2026-03-31" },
      "x-ai/grok-4.20-multi-agent": { cost: { cacheRead: 0.2, cacheWrite: 1.25, input: 1.25, output: 2.5 }, name: "Grok 4.20 Multi-Agent", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 2.5, input: 2.5, output: 5 }, minContext: 200000 }], release: "2026-03-09" },
      "x-ai/grok-4.3": { cost: { cacheRead: 0.2, cacheWrite: 1.25, input: 1.25, output: 2.5 }, name: "Grok 4.3", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 2.5, input: 2.5, output: 5 }, minContext: 200000 }], release: "2026-04-17" },
      "x-ai/grok-4.5": { cost: { cacheRead: 0.3, cacheWrite: 2, input: 2, output: 6 }, name: "Grok 4.5", tiers: [{ cost: { cacheRead: 0.6, cacheWrite: 4, input: 4, output: 12 }, minContext: 200000 }], release: "2026-07-08" },
      "x-ai/grok-4.6": { cost: { cacheRead: 0.5, cacheWrite: 2, input: 2, output: 6 }, name: "Grok 4.6", tiers: [{ cost: { cacheRead: 1, cacheWrite: 4, input: 4, output: 12 }, minContext: 200000 }], release: "2026-08-12" },
      "x-ai/grok-4.7": { cost: { cacheRead: 0.5, cacheWrite: 2, input: 2, output: 6 }, name: "Grok 4.7", tiers: [{ cost: { cacheRead: 1, cacheWrite: 4, input: 4, output: 12 }, minContext: 200000 }], release: "2026-09-21" },
      "xiaomi/mimo-v2.6-flash": { cost: { cacheRead: 0.0028, cacheWrite: 0.14, input: 0.14, output: 0.28 }, name: "MiMo-V2.6-Flash", tiers: [], release: "2026-09-22" },
      "xiaomi/mimo-v2.6-flash-mopd": { cost: { cacheRead: 0.05, cacheWrite: 0.5, input: 0.5, output: 1 }, name: "MiMo-V2.6-Flash-MOPD", tiers: [], release: "2026-09-27" },
      "xiaomi/mimo-v2.6-pro": { cost: { cacheRead: 0.0036, cacheWrite: 0.435, input: 0.435, output: 0.87 }, name: "MiMo-V2.6-Pro", tiers: [], release: "2026-09-22" },
      "xiaomi/mimo-v2.6-pro-ultraspeed": { cost: { cacheRead: 0.036, cacheWrite: 4.35, input: 4.35, output: 8.7 }, name: "MiMo-V2.6-Pro-UltraSpeed", tiers: [], release: "2026-09-22" },
      "z-ai/glm-4.5-air": { cost: { cacheRead: 0.03, cacheWrite: 0.2, input: 0.2, output: 1.1 }, name: "GLM-4.5-Air", tiers: [], release: "2025-07-28" },
      "z-ai/glm-4.6": { cost: { cacheRead: 0.1, cacheWrite: 0.5, input: 0.5, output: 2 }, name: "GLM-4.6", tiers: [], release: "2025-09-30" },
      "z-ai/glm-4.6v": { cost: { cacheRead: 0.05, cacheWrite: 0.3, input: 0.3, output: 0.9 }, name: "GLM-4.6V", tiers: [], release: "2025-12-08" },
      "z-ai/glm-4.7": { cost: { cacheRead: 0.08, cacheWrite: 0.4, input: 0.4, output: 1.75 }, name: "GLM-4.7", tiers: [], release: "2025-12-22" },
      "z-ai/glm-4.7-flash": { cost: { cacheRead: 0.0605, cacheWrite: 0.0605, input: 0.0605, output: 0.4 }, name: "GLM-4.7-Flash", tiers: [], release: "2026-01-19" },
      "z-ai/glm-5": { cost: { cacheRead: 0.12, cacheWrite: 0.6, input: 0.6, output: 1.92 }, name: "GLM-5", tiers: [], release: "2026-02-12" },
      "z-ai/glm-5.1": { cost: { cacheRead: 0.312, cacheWrite: 1.95, input: 1.95, output: 6.2 }, name: "GLM-5.1", tiers: [], release: "2026-04-07" },
      "z-ai/glm-5.1:tee": { cost: { cacheRead: 0.312, cacheWrite: 1.95, input: 1.95, output: 6.2 }, name: "GLM 5.1 (TEE)", tiers: [], release: "2026-04-07" },
      "z-ai/glm-5.2": { cost: { cacheRead: 0.14, cacheWrite: 0.62, input: 0.62, output: 2.42 }, name: "GLM-5.2", tiers: [], release: "2026-06-16" },
      "z-ai/glm-5.3": { cost: { cacheRead: 0, cacheWrite: 0.45, input: 0.45, output: 2 }, name: "GLM-5.3", tiers: [], release: "2026-08-14" },
      "z-ai/glm-5.3-flash": { cost: { cacheRead: 0.015, cacheWrite: 0.075, input: 0.075, output: 0.25 }, name: "GLM-5.3-Flash", tiers: [], release: "2026-08-26" },
      "z-ai/glm-5.3-flash:tee": { cost: { cacheRead: 0.012, cacheWrite: 0.08, input: 0.08, output: 0.5 }, name: "GLM 5.3 Flash (TEE)", tiers: [], release: "2026-08-26" },
      "z-ai/glm-5.3-flashx": { cost: { cacheRead: 0.075, cacheWrite: 0.37, input: 0.37, output: 1.25 }, name: "GLM-5.3-FlashX", tiers: [], release: "2026-09-18" },
      "z-ai/glm-5.3-flashx-legal": { cost: { cacheRead: 0.075, cacheWrite: 0.37, input: 0.37, output: 1.25 }, name: "GLM-5.3-FlashX-Legal", tiers: [], release: "2026-11-02" },
      "z-ai/glm-5.3-prime": { cost: { cacheRead: 0.336, cacheWrite: 1.68, input: 1.68, output: 5.28 }, name: "GLM 5.3 Prime", tiers: [], release: "2026-09-23" },
      "z-ai/glm-5.3:free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "GLM 5.3 (free)", tiers: [], release: "2026-08-14" },
      "z-ai/glm-5.3:tee": { cost: { cacheRead: 0.45, cacheWrite: 1.8, input: 1.8, output: 5.75 }, name: "GLM 5.3 (TEE)", tiers: [], release: "2026-08-14" },
      "z-ai/glm-5.4": { cost: { cacheRead: 0.26, cacheWrite: 1.4, input: 1.4, output: 4.4 }, name: "GLM-5.4", tiers: [], release: "2026-11-23" },
      "z-ai/glm-5v-turbo": { cost: { cacheRead: 0.24, cacheWrite: 1.2, input: 1.2, output: 4 }, name: "GLM-5V-Turbo", tiers: [], release: "2026-04-02" },
      "~anthropic/claude-fable-latest": { cost: { cacheRead: 0.2, cacheWrite: 10, input: 8, output: 40 }, name: "Claude Fable Latest", tiers: [], release: "2026-06-09" },
      "~anthropic/claude-haiku-latest": { cost: { cacheRead: 0.01, cacheWrite: 0.125, input: 0.1, output: 0.5 }, name: "Claude Haiku Latest", tiers: [{ cost: { cacheRead: 0.05, cacheWrite: 0.625, input: 0.5, output: 2.5 }, minContext: 1e5 }], release: "2026-04-27" },
      "~anthropic/claude-opus-latest": { cost: { cacheRead: 0.2, cacheWrite: 5, input: 4, output: 20 }, name: "Claude Opus Latest", tiers: [], release: "2026-04-21" },
      "~anthropic/claude-sonnet-latest": { cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 10 }, name: "Claude Sonnet Latest", tiers: [], release: "2026-04-27" },
      "~deepseek/deepseek-flash-latest": { cost: { cacheRead: 0.018, cacheWrite: 0.02, input: 0.02, output: 0.1 }, name: "DeepSeek Flash Latest", tiers: [], release: "2026-09-14" },
      "~deepseek/deepseek-flash-latest:tee": { cost: { cacheRead: 0.0021, cacheWrite: 0.21, input: 0.21, output: 1.1 }, name: "DeepSeek Flash Latest (TEE)", tiers: [], release: "2026-09-14" },
      "~deepseek/deepseek-pro-latest": { cost: { cacheRead: 0.044, cacheWrite: 1.32, input: 1.32, output: 3.96 }, name: "DeepSeek Pro Latest", tiers: [], release: "2026-09-14" },
      "~deepseek/deepseek-v4-flash-latest": { cost: { cacheRead: 0.015, cacheWrite: 0.06, input: 0.06, output: 0.18 }, name: "DeepSeek V4 Flash Latest", tiers: [], release: "2026-08-01" },
      "~google/gemini-carbon-latest": { cost: { cacheRead: 0.2, cacheWrite: 4, input: 4, output: 20 }, name: "Gemini Carbon Latest", tiers: [], release: "2026-11-30" },
      "~google/gemini-flash-latest": { cost: { cacheRead: 0.075, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Gemini Flash Latest", tiers: [], release: "2026-04-27" },
      "~google/gemini-helium-latest": { cost: { cacheRead: 0.075, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Gemini Helium Latest", tiers: [], release: "2026-12-18" },
      "~google/gemini-neon-latest": { cost: { cacheRead: 0.15, cacheWrite: 3, input: 3, output: 15 }, name: "Gemini Neon Latest", tiers: [], release: "2026-11-30" },
      "~google/gemini-pro-latest": { cost: { cacheRead: 0.2, cacheWrite: 4, input: 4, output: 20 }, name: "Gemini Pro Latest", tiers: [], release: "2026-04-27" },
      "~moonshotai/kimi-latest": { cost: { cacheRead: 0.182, cacheWrite: 0.192, input: 0.192, output: 15.9 }, name: "Kimi Latest", tiers: [], release: "2026-04-27" },
      "~moonshotai/kimi-pro-latest": { cost: { cacheRead: 0.15, cacheWrite: 0.3, input: 0.3, output: 8 }, name: "Kimi Pro Latest", tiers: [], release: "2026-11-30" },
      "~moonshotai/kimi-pro-latest:tee": { cost: { cacheRead: 0.27, cacheWrite: 2.7, input: 2.7, output: 13.5 }, name: "Kimi Pro Latest (TEE)", tiers: [], release: "2026-11-30" },
      "~openai/gpt-astra-latest": { cost: { cacheRead: 0.4, cacheWrite: 10, input: 8, output: 40 }, name: "GPT Astra Latest", tiers: [{ cost: { cacheRead: 0.8, cacheWrite: 20, input: 16, output: 60 }, minContext: 272000 }], release: "2026-09-11" },
      "~openai/gpt-luna-latest": { cost: { cacheRead: 0.01, cacheWrite: 0.125, input: 0.1, output: 0.5 }, name: "GPT Luna Latest", tiers: [{ cost: { cacheRead: 0.02, cacheWrite: 0.25, input: 0.2, output: 0.75 }, minContext: 272000 }], release: "2026-09-11" },
      "~openai/gpt-mini-latest": { cost: { cacheRead: 0.075, cacheWrite: 0.75, input: 0.75, output: 4.5 }, name: "GPT Mini Latest", tiers: [], release: "2026-04-27" },
      "~openai/gpt-sol-latest": { cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 10 }, name: "GPT Sol Latest", tiers: [{ cost: { cacheRead: 0.2, cacheWrite: 5, input: 4, output: 15 }, minContext: 272000 }], release: "2026-09-11" },
      "~openai/gpt-terra-latest": { cost: { cacheRead: 0.05, cacheWrite: 1.25, input: 1, output: 5 }, name: "GPT Terra Latest", tiers: [{ cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 7.5 }, minContext: 272000 }], release: "2026-09-11" },
      "~x-ai/grok-latest": { cost: { cacheRead: 0.5, cacheWrite: 2, input: 2, output: 6 }, name: "Grok Latest", tiers: [{ cost: { cacheRead: 1, cacheWrite: 4, input: 4, output: 12 }, minContext: 200000 }], release: "2026-07-08" },
      "~z-ai/glm-flash-latest": { cost: { cacheRead: 0.015, cacheWrite: 0.075, input: 0.075, output: 0.25 }, name: "GLM Flash Latest", tiers: [], release: "2026-08-27" },
      "~z-ai/glm-flash-latest:tee": { cost: { cacheRead: 0.012, cacheWrite: 0.08, input: 0.08, output: 0.5 }, name: "GLM Flash Latest (TEE)", tiers: [], release: "2026-08-27" },
      "~z-ai/glm-latest": { cost: { cacheRead: 0.26, cacheWrite: 1.4, input: 1.4, output: 4.4 }, name: "GLM Latest", tiers: [], release: "2026-08-19" },
      "~z-ai/glm-latest:tee": { cost: { cacheRead: 0.45, cacheWrite: 1.8, input: 1.8, output: 5.75 }, name: "GLM Latest (TEE)", tiers: [], release: "2026-08-19" }
    } },
    opencode: { name: "OpenCode Zen", source: "OpenCode Zen list", models: {
      "amazon-ergo-1.0": { cost: { cacheRead: 0.033, cacheWrite: 1.375, input: 1.1, output: 3.3 }, name: "Amazon Ergo 1.0", tiers: [], release: "2026-12-01" },
      "beam-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Beam Free", tiers: [], release: "2026-10-05" },
      "big-pickle": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Big Pickle", tiers: [], release: "2025-10-17" },
      "cat-jam-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Cat Jam Free", tiers: [], release: "2026-10-12" },
      "claude-3-5-haiku": { cost: { cacheRead: 0.08, cacheWrite: 1, input: 0.8, output: 4 }, name: "Claude Haiku 3.5", tiers: [], release: "2024-10-22" },
      "claude-fable-5": { cost: { cacheRead: 1, cacheWrite: 12.5, input: 10, output: 50 }, name: "Claude Fable 5", tiers: [], release: "2026-06-09" },
      "claude-fable-5-1": { cost: { cacheRead: 0.25, cacheWrite: 12.5, input: 10, output: 50 }, name: "Claude Fable 5.1", tiers: [], release: "2026-09-01" },
      "claude-fable-5-2": { cost: { cacheRead: 0.2, cacheWrite: 10, input: 8, output: 40 }, name: "Claude Fable 5.2", tiers: [], release: "2026-11-09" },
      "claude-haiku-4-5": { cost: { cacheRead: 0.1, cacheWrite: 1.25, input: 1, output: 5 }, name: "Claude Haiku 4.5", tiers: [], release: "2025-10-15" },
      "claude-haiku-5-5": { cost: { cacheRead: 0.01, cacheWrite: 0.125, input: 0.1, output: 0.5 }, name: "Claude Haiku 5.5", tiers: [{ cost: { cacheRead: 0.05, cacheWrite: 0.625, input: 0.5, output: 2.5 }, minContext: 1e5 }], release: "2026-10-07" },
      "claude-opus-4-1": { cost: { cacheRead: 1.5, cacheWrite: 18.75, input: 15, output: 75 }, name: "Claude Opus 4.1", tiers: [], release: "2025-08-05" },
      "claude-opus-4-5": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 25 }, name: "Claude Opus 4.5", tiers: [], release: "2025-11-24" },
      "claude-opus-4-6": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 25 }, name: "Claude Opus 4.6", tiers: [], release: "2026-02-05" },
      "claude-opus-4-7": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 25 }, name: "Claude Opus 4.7", tiers: [], release: "2026-04-16" },
      "claude-opus-4-8": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 25 }, name: "Claude Opus 4.8", tiers: [], release: "2026-05-28" },
      "claude-opus-5": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 25 }, name: "Claude Opus 5", tiers: [], release: "2026-07-24" },
      "claude-opus-5-5": { cost: { cacheRead: 0.2, cacheWrite: 5, input: 4, output: 20 }, name: "Claude Opus 5.5", tiers: [], release: "2026-09-22" },
      "claude-opus-5-6": { cost: { cacheRead: 0.2, cacheWrite: 5, input: 4, output: 20 }, name: "Claude Opus 5.6", tiers: [], release: "2026-12-21" },
      "claude-sonnet-4": { cost: { cacheRead: 0.3, cacheWrite: 3.75, input: 3, output: 15 }, name: "Claude Sonnet 4", tiers: [{ cost: { cacheRead: 0.6, cacheWrite: 7.5, input: 6, output: 22.5 }, minContext: 200000 }], release: "2025-05-22" },
      "claude-sonnet-4-5": { cost: { cacheRead: 0.3, cacheWrite: 3.75, input: 3, output: 15 }, name: "Claude Sonnet 4.5", tiers: [{ cost: { cacheRead: 0.6, cacheWrite: 7.5, input: 6, output: 22.5 }, minContext: 200000 }], release: "2025-09-29" },
      "claude-sonnet-4-6": { cost: { cacheRead: 0.3, cacheWrite: 3.75, input: 3, output: 15 }, name: "Claude Sonnet 4.6", tiers: [], release: "2026-02-17" },
      "claude-sonnet-5": { cost: { cacheRead: 0.2, cacheWrite: 2.5, input: 2, output: 10 }, name: "Claude Sonnet 5", tiers: [], release: "2026-06-30" },
      "claude-sonnet-5-5": { cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 10 }, name: "Claude Sonnet 5.5", tiers: [], release: "2026-09-28" },
      "claude-sonnet-5-6": { cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 10 }, name: "Claude Sonnet 5.6", tiers: [], release: "2026-12-21" },
      "crouton-alpha-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Crouton Alpha Free", tiers: [], release: "2026-11-03" },
      "deepseek-v4-flash": { cost: { cacheRead: 0.028, cacheWrite: 0.14, input: 0.14, output: 0.28 }, name: "DeepSeek V4 Flash", tiers: [], release: "2026-07-31" },
      "deepseek-v4-flash-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "DeepSeek V4 Flash Free", tiers: [], release: "2026-07-31" },
      "deepseek-v4-flash-vision-exp": { cost: { cacheRead: 0.028, cacheWrite: 0.14, input: 0.14, output: 0.28 }, name: "DeepSeek V4 Flash Vision Exp", tiers: [], release: "2026-08-21" },
      "deepseek-v4-pro": { cost: { cacheRead: 0.145, cacheWrite: 1.74, input: 1.74, output: 3.48 }, name: "DeepSeek V4 Pro", tiers: [], release: "2026-04-24" },
      "deepseek-v4.1-flash": { cost: { cacheRead: 0.0024, cacheWrite: 0.12, input: 0.12, output: 0.48 }, name: "DeepSeek V4.1 Flash 1214", tiers: [], release: "2026-12-14" },
      "deepseek-v4.1-flash-fast": { cost: { cacheRead: 0.012, cacheWrite: 0.6, input: 0.6, output: 2.4 }, name: "DeepSeek V4.1 Flash 1214 Fast", tiers: [], release: "2026-12-15" },
      "deepseek-v4.1-flash-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "DeepSeek V4.1 Flash 1214 Free", tiers: [], release: "2026-12-14" },
      "deepseek-v4.1-flash-ultra-fast": { cost: { cacheRead: 0.024, cacheWrite: 1.2, input: 1.2, output: 4.8 }, name: "DeepSeek V4.1 Flash 1214 Ultra Fast", tiers: [], release: "2026-12-07" },
      "exo-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Exo Free", tiers: [], release: "2026-10-06" },
      "fledge-alpha-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Fledge Alpha Free", tiers: [], release: "2026-10-01" },
      "flint-40b-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Flint 40B Free", tiers: [], release: "2026-10-21" },
      "flint-v1.1-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Flint 1.1 Free", tiers: [], release: "2026-12-02" },
      "gemini-3-flash": { cost: { cacheRead: 0.05, cacheWrite: 0.5, input: 0.5, output: 3 }, name: "Gemini 3 Flash", tiers: [], release: "2025-12-17" },
      "gemini-3-pro": { cost: { cacheRead: 0.2, cacheWrite: 2, input: 2, output: 12 }, name: "Gemini 3 Pro", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 4, input: 4, output: 18 }, minContext: 200000 }], release: "2025-11-18" },
      "gemini-3.1-pro": { cost: { cacheRead: 0.2, cacheWrite: 2, input: 2, output: 12 }, name: "Gemini 3.1 Pro Preview", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 4, input: 4, output: 18 }, minContext: 200000 }], release: "2026-02-19" },
      "gemini-3.5-flash": { cost: { cacheRead: 0.15, cacheWrite: 1.5, input: 1.5, output: 9 }, name: "Gemini 3.5 Flash", tiers: [], release: "2026-05-19" },
      "gemini-3.5-flash-lite": { cost: { cacheRead: 0.03, cacheWrite: 0.3, input: 0.3, output: 2.5 }, name: "Gemini 3.5 Flash Lite", tiers: [], release: "2026-07-21" },
      "gemini-3.6-flash": { cost: { cacheRead: 0.075, cacheWrite: 0.75, input: 0.75, output: 3.75 }, name: "Gemini 3.6 Flash", tiers: [], release: "2026-07-21" },
      "gemini-3.7-flash": { cost: { cacheRead: 0.075, cacheWrite: 0.75, input: 0.75, output: 3.75 }, name: "Gemini 3.7 Flash", tiers: [], release: "2026-08-13" },
      "gemini-3.8-flash": { cost: { cacheRead: 0.075, cacheWrite: 0.75, input: 0.75, output: 3.75 }, name: "Gemini 3.8 Flash", tiers: [], release: "2026-09-02" },
      "gemini-4-argon": { cost: { cacheRead: 0.2, cacheWrite: 4, input: 4, output: 20 }, name: "Gemini 4 Argon", tiers: [], release: "2026-10-13" },
      "gemini-4-carbon": { cost: { cacheRead: 0.2, cacheWrite: 4, input: 4, output: 20 }, name: "Gemini 4 Carbon", tiers: [], release: "2026-11-10" },
      "gemini-4-hydrogen": { cost: { cacheRead: 0.075, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Gemini 4 Hydrogen", tiers: [], release: "2026-11-12" },
      "gemini-4-neon": { cost: { cacheRead: 0.15, cacheWrite: 3, input: 3, output: 15 }, name: "Gemini 4 Neon", tiers: [], release: "2026-11-18" },
      "gemini-helium": { cost: { cacheRead: 0.075, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Gemini Helium", tiers: [], release: "2026-12-18" },
      "glm-4.6": { cost: { cacheRead: 0.1, cacheWrite: 0.6, input: 0.6, output: 2.2 }, name: "GLM-4.6", tiers: [], release: "2025-09-30" },
      "glm-4.7": { cost: { cacheRead: 0.1, cacheWrite: 0.6, input: 0.6, output: 2.2 }, name: "GLM-4.7", tiers: [], release: "2025-12-22" },
      "glm-4.7-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "GLM-4.7 Free", tiers: [], release: "2025-12-22" },
      "glm-5": { cost: { cacheRead: 0.2, cacheWrite: 1, input: 1, output: 3.2 }, name: "GLM-5", tiers: [], release: "2026-02-12" },
      "glm-5-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "GLM-5 Free", tiers: [], release: "2026-02-12" },
      "glm-5.1": { cost: { cacheRead: 0.26, cacheWrite: 1.4, input: 1.4, output: 4.4 }, name: "GLM-5.1", tiers: [], release: "2026-04-07" },
      "glm-5.2": { cost: { cacheRead: 0.26, cacheWrite: 1.4, input: 1.4, output: 4.4 }, name: "GLM-5.2", tiers: [], release: "2026-06-16" },
      "glm-5.3": { cost: { cacheRead: 0.104, cacheWrite: 0.56, input: 0.56, output: 1.76 }, name: "GLM-5.3", tiers: [], release: "2026-08-14" },
      "glm-5.3-fast": { cost: { cacheRead: 0.52, cacheWrite: 2.8, input: 2.8, output: 8.8 }, name: "GLM-5.3 Fast", tiers: [], release: "2026-12-19" },
      "glm-5.3-flash": { cost: { cacheRead: 0.03, cacheWrite: 0.15, input: 0.15, output: 0.5 }, name: "GLM-5.3-Flash", tiers: [], release: "2026-08-26" },
      "glm-5.3-flash-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "GLM-5.3-Flash Free", tiers: [], release: "2026-08-26" },
      "gpt-5": { cost: { cacheRead: 0.107, cacheWrite: 1.07, input: 1.07, output: 8.5 }, name: "GPT-5", tiers: [], release: "2025-08-07" },
      "gpt-5-codex": { cost: { cacheRead: 0.107, cacheWrite: 1.07, input: 1.07, output: 8.5 }, name: "GPT-5 Codex", tiers: [], release: "2025-09-15" },
      "gpt-5-nano": { cost: { cacheRead: 0.005, cacheWrite: 0.05, input: 0.05, output: 0.4 }, name: "GPT-5 Nano", tiers: [], release: "2025-08-07" },
      "gpt-5.1": { cost: { cacheRead: 0.107, cacheWrite: 1.07, input: 1.07, output: 8.5 }, name: "GPT-5.1", tiers: [], release: "2025-11-13" },
      "gpt-5.1-codex": { cost: { cacheRead: 0.107, cacheWrite: 1.07, input: 1.07, output: 8.5 }, name: "GPT-5.1 Codex", tiers: [], release: "2025-11-13" },
      "gpt-5.1-codex-max": { cost: { cacheRead: 0.125, cacheWrite: 1.25, input: 1.25, output: 10 }, name: "GPT-5.1 Codex Max", tiers: [], release: "2025-11-13" },
      "gpt-5.1-codex-mini": { cost: { cacheRead: 0.025, cacheWrite: 0.25, input: 0.25, output: 2 }, name: "GPT-5.1 Codex Mini", tiers: [], release: "2025-11-13" },
      "gpt-5.2": { cost: { cacheRead: 0.175, cacheWrite: 1.75, input: 1.75, output: 14 }, name: "GPT-5.2", tiers: [], release: "2025-12-11" },
      "gpt-5.2-codex": { cost: { cacheRead: 0.175, cacheWrite: 1.75, input: 1.75, output: 14 }, name: "GPT-5.2 Codex", tiers: [], release: "2025-12-11" },
      "gpt-5.3-codex": { cost: { cacheRead: 0.175, cacheWrite: 1.75, input: 1.75, output: 14 }, name: "GPT-5.3 Codex", tiers: [], release: "2026-02-05" },
      "gpt-5.3-codex-spark": { cost: { cacheRead: 0.175, cacheWrite: 1.75, input: 1.75, output: 14 }, name: "GPT-5.3 Codex Spark", tiers: [], release: "2026-02-05" },
      "gpt-5.4": { cost: { cacheRead: 0.25, cacheWrite: 2.5, input: 2.5, output: 15 }, name: "GPT-5.4", tiers: [{ cost: { cacheRead: 0.5, cacheWrite: 5, input: 5, output: 22.5 }, minContext: 272000 }], release: "2026-03-05" },
      "gpt-5.4-mini": { cost: { cacheRead: 0.075, cacheWrite: 0.75, input: 0.75, output: 4.5 }, name: "GPT-5.4 Mini", tiers: [], release: "2026-03-17" },
      "gpt-5.4-nano": { cost: { cacheRead: 0.02, cacheWrite: 0.2, input: 0.2, output: 1.25 }, name: "GPT-5.4 Nano", tiers: [], release: "2026-03-17" },
      "gpt-5.4-pro": { cost: { cacheRead: 30, cacheWrite: 30, input: 30, output: 180 }, name: "GPT-5.4 Pro", tiers: [], release: "2026-03-05" },
      "gpt-5.5": { cost: { cacheRead: 0.5, cacheWrite: 5, input: 5, output: 30 }, name: "GPT-5.5", tiers: [{ cost: { cacheRead: 1, cacheWrite: 10, input: 10, output: 45 }, minContext: 272000 }], release: "2026-04-23" },
      "gpt-5.5-pro": { cost: { cacheRead: 30, cacheWrite: 30, input: 30, output: 180 }, name: "GPT-5.5 Pro", tiers: [], release: "2026-04-23" },
      "gpt-5.6-luna": { cost: { cacheRead: 0.02, cacheWrite: 0.25, input: 0.2, output: 1.2 }, name: "GPT-5.6 Luna", tiers: [{ cost: { cacheRead: 0.04, cacheWrite: 0.5, input: 0.4, output: 1.8 }, minContext: 272000 }], release: "2026-07-09" },
      "gpt-5.6-sol": { cost: { cacheRead: 0.4, cacheWrite: 5, input: 4, output: 20 }, name: "GPT-5.6 Sol", tiers: [{ cost: { cacheRead: 0.8, cacheWrite: 10, input: 8, output: 30 }, minContext: 272000 }], release: "2026-07-09" },
      "gpt-5.6-terra": { cost: { cacheRead: 0.2, cacheWrite: 2.5, input: 2, output: 12 }, name: "GPT-5.6 Terra", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 5, input: 4, output: 18 }, minContext: 272000 }], release: "2026-07-09" },
      "gpt-6-astra": { cost: { cacheRead: 1, cacheWrite: 12.5, input: 10, output: 50 }, name: "GPT-6 Astra", tiers: [{ cost: { cacheRead: 2, cacheWrite: 25, input: 20, output: 75 }, minContext: 272000 }], release: "2026-09-04" },
      "gpt-6-luna": { cost: { cacheRead: 0.01, cacheWrite: 0.125, input: 0.1, output: 0.5 }, name: "GPT-6 Luna", tiers: [{ cost: { cacheRead: 0.02, cacheWrite: 0.25, input: 0.2, output: 0.75 }, minContext: 272000 }], release: "2026-09-22" },
      "gpt-6-sol": { cost: { cacheRead: 0.2, cacheWrite: 2.5, input: 2, output: 10 }, name: "GPT-6 Sol", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 5, input: 4, output: 15 }, minContext: 272000 }], release: "2026-09-22" },
      "gpt-6.1-sol": { cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 10 }, name: "GPT-6.1 Sol", tiers: [{ cost: { cacheRead: 0.2, cacheWrite: 5, input: 4, output: 15 }, minContext: 272000 }], release: "2026-09-29" },
      "gpt-6.2-astra": { cost: { cacheRead: 0.4, cacheWrite: 10, input: 8, output: 40 }, name: "GPT-6.2 Astra", tiers: [{ cost: { cacheRead: 0.8, cacheWrite: 20, input: 16, output: 60 }, minContext: 272000 }], release: "2026-11-17" },
      "gpt-6.2-sol": { cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 10 }, name: "GPT-6.2 Sol", tiers: [{ cost: { cacheRead: 0.2, cacheWrite: 5, input: 4, output: 15 }, minContext: 272000 }], release: "2026-11-17" },
      "gpt-6.3-astra": { cost: { cacheRead: 0.4, cacheWrite: 10, input: 8, output: 40 }, name: "GPT-6.3 Astra", tiers: [{ cost: { cacheRead: 0.8, cacheWrite: 20, input: 16, output: 60 }, minContext: 272000 }], release: "2026-12-11" },
      "grok-4.5": { cost: { cacheRead: 0.3, cacheWrite: 2, input: 2, output: 6 }, name: "Grok 4.5", tiers: [{ cost: { cacheRead: 0.6, cacheWrite: 4, input: 4, output: 12 }, minContext: 200000 }], release: "2026-07-08" },
      "grok-4.6": { cost: { cacheRead: 0.5, cacheWrite: 2, input: 2, output: 6 }, name: "Grok 4.6", tiers: [{ cost: { cacheRead: 1, cacheWrite: 4, input: 4, output: 12 }, minContext: 200000 }], release: "2026-08-12" },
      "grok-4.7": { cost: { cacheRead: 0.5, cacheWrite: 2, input: 2, output: 6 }, name: "Grok 4.7", tiers: [{ cost: { cacheRead: 1, cacheWrite: 4, input: 4, output: 12 }, minContext: 200000 }], release: "2026-09-21" },
      "grok-build-0.1": { cost: { cacheRead: 0.2, cacheWrite: 1, input: 1, output: 2 }, name: "Grok Build 0.1", tiers: [], release: "2026-04-16" },
      "grok-code": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Grok Code Fast 1", tiers: [], release: "2025-08-28" },
      "hy3-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Hy3 Free", tiers: [], release: "2026-07-06" },
      "hy3-preview-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Hy3 preview Free", tiers: [], release: "2026-04-20" },
      hy4: { cost: { cacheRead: 0.042, cacheWrite: 0.834, input: 0.834, output: 2.501 }, name: "Hy4", tiers: [], release: "2026-11-04" },
      "hy4-flash-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Hy4.1 flash Free", tiers: [], release: "2026-11-16" },
      "iceman-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Iceman Free", tiers: [], release: "2026-11-06" },
      "inkling-2-small-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Inkling 2 Small Free", tiers: [], release: "2026-11-05" },
      "kimi-k2": { cost: { cacheRead: 0.4, cacheWrite: 0.4, input: 0.4, output: 2.5 }, name: "Kimi K2", tiers: [], release: "2025-09-05" },
      "kimi-k2-thinking": { cost: { cacheRead: 0.4, cacheWrite: 0.4, input: 0.4, output: 2.5 }, name: "Kimi K2 Thinking", tiers: [], release: "2025-11-06" },
      "kimi-k2.5": { cost: { cacheRead: 0.1, cacheWrite: 0.6, input: 0.6, output: 3 }, name: "Kimi K2.5", tiers: [], release: "2026-01-27" },
      "kimi-k2.5-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Kimi K2.5 Free", tiers: [], release: "2026-01-27" },
      "kimi-k2.6": { cost: { cacheRead: 0.16, cacheWrite: 0.95, input: 0.95, output: 4 }, name: "Kimi K2.6", tiers: [], release: "2026-04-20" },
      "kimi-k3": { cost: { cacheRead: 0.3, cacheWrite: 3, input: 3, output: 15 }, name: "Kimi K3", tiers: [], release: "2026-07-16" },
      "kimi-k3.1-pro": { cost: { cacheRead: 0.2, cacheWrite: 2, input: 2, output: 10 }, name: "Kimi K3.1 Pro", tiers: [], release: "2026-10-23" },
      "kimi-k3.1-pro-fast": { cost: { cacheRead: 0.4, cacheWrite: 4, input: 4, output: 20 }, name: "Kimi K3.1 Pro Fast", tiers: [], release: "2026-12-19" },
      "laguna-s-2.1-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Laguna S 2.1 Free", tiers: [], release: "2026-07-21" },
      "ling-2.6-flash-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Ling 2.6 Flash Free", tiers: [], release: "2026-04-28" },
      "ling-3.0-flash-fin-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Ling 3.0 Flash Fin Free", tiers: [], release: "2026-08-27" },
      "ling-3.0-flash-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Ling-3.0-flash Free", tiers: [], release: "2026-07-23" },
      "ling-3.0-tiny-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Ling-3.0-tiny Free", tiers: [], release: "2026-08-07" },
      "ling-3.1-flash-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Ling 3.1 Flash Free", tiers: [], release: "2026-09-29" },
      "ll-alpha-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "LL Alpha Free", tiers: [], release: "2026-10-15" },
      "longcat-2.0-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "LongCat-2.0 Free", tiers: [], release: "2026-06-30" },
      "longcat-2.5-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "LongCat 2.5 Free", tiers: [], release: "2026-11-02" },
      "longcat-2.5-preview-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "LongCat 2.5 Preview Free", tiers: [], release: "2026-09-25" },
      "mimo-v2-flash-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "MiMo V2 Flash Free", tiers: [], release: "2025-12-16" },
      "mimo-v2-omni-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "MiMo V2 Omni Free", tiers: [], release: "2026-03-18" },
      "mimo-v2-pro-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "MiMo V2 Pro Free", tiers: [], release: "2026-03-18" },
      "mimo-v2.5-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "MiMo V2.5 Free", tiers: [], release: "2026-04-22" },
      "mimo-v2.6-flash-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "MiMo-V2.6-Flash Free", tiers: [], release: "2026-09-22" },
      "minimax-m2.1": { cost: { cacheRead: 0.1, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "MiniMax-M2.1", tiers: [], release: "2025-12-23" },
      "minimax-m2.1-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "MiniMax-M2.1 Free", tiers: [], release: "2025-12-23" },
      "minimax-m2.5": { cost: { cacheRead: 0.06, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "MiniMax-M2.5", tiers: [], release: "2026-02-12" },
      "minimax-m2.5-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "MiniMax-M2.5 Free", tiers: [], release: "2026-02-12" },
      "minimax-m2.7": { cost: { cacheRead: 0.06, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "MiniMax-M2.7", tiers: [], release: "2026-03-18" },
      "minimax-m3": { cost: { cacheRead: 0.06, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "MiniMax-M3", tiers: [], release: "2026-06-01" },
      "minimax-m3-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "MiniMax-M3 Free", tiers: [], release: "2026-06-01" },
      "minimax-m3.1-flash": { cost: { cacheRead: 0.015, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "MiniMax M3.1 Flash", tiers: [], release: "2026-10-19" },
      "minimax-m3.1-flash-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "MiniMax M3.1 Flash Free", tiers: [], release: "2026-10-19" },
      "mistral-large-4": { cost: { cacheRead: 0.07, cacheWrite: 0.68, input: 0.68, output: 2.09 }, name: "Mistral Large 4", tiers: [], release: "2026-10-05" },
      "muse-ember-1.0": { cost: { cacheRead: 0.004, cacheWrite: 0, input: 0.1, output: 0.5 }, name: "Muse Ember 1.0", tiers: [{ cost: { cacheRead: 0.012, cacheWrite: 0, input: 0.3, output: 1.5 }, minContext: 200000 }], release: "2026-11-09" },
      "muse-ember-1.1": { cost: { cacheRead: 0.002, cacheWrite: 0.07, input: 0.07, output: 0.35 }, name: "Muse Ember 1.1", tiers: [], release: "2026-12-18" },
      "muse-ember-1.1-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Muse Ember 1.1 Free", tiers: [], release: "2026-12-08" },
      "muse-spark-1.2": { cost: { cacheRead: 0.15, cacheWrite: 1.25, input: 1.25, output: 4.25 }, name: "Muse Spark 1.2", tiers: [], release: "2026-08-05" },
      "muse-spark-1.2-contributor-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Muse Spark 1.2 Free", tiers: [], release: "2026-08-05" },
      "muse-spark-1.3": { cost: { cacheRead: 0.15, cacheWrite: 1.25, input: 1.25, output: 4.25 }, name: "Muse Spark 1.3", tiers: [], release: "2026-09-02" },
      "muse-spark-1.3-contributor-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Muse Spark 1.3 Free", tiers: [], release: "2026-09-02" },
      "muse-wonder-1.0": { cost: { cacheRead: 0.2, cacheWrite: 4, input: 4, output: 20 }, name: "Muse Wonder", tiers: [], release: "2026-10-12" },
      "nemotron-3-super-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Nemotron 3 Super Free", tiers: [], release: "2026-03-11" },
      "nemotron-3-ultra-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Nemotron 3 Ultra Free", tiers: [], release: "2026-06-04" },
      "nemotron-3.5-lightning-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Nemotron 3.5 Lightning Free", tiers: [], release: "2026-08-11" },
      "nemotron-3.5-super-vl": { cost: { cacheRead: 0.02, cacheWrite: 0.15, input: 0.15, output: 0.5 }, name: "Nemotron 3.5 Super VL", tiers: [], release: "2026-10-15" },
      "nemotron-3.5-super-vl-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Nemotron 3.5 Super VL Free", tiers: [], release: "2026-10-15" },
      "north-mini-code-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "North Mini Code Free", tiers: [], release: "2026-06-09" },
      "pulse-alpha-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Pulse Alpha Free", tiers: [], release: "2026-11-02" },
      "qwen3-coder": { cost: { cacheRead: 0.45, cacheWrite: 0.45, input: 0.45, output: 1.8 }, name: "Qwen3 Coder", tiers: [], release: "2025-07-22" },
      "qwen3.5-plus": { cost: { cacheRead: 0.02, cacheWrite: 0.25, input: 0.2, output: 1.2 }, name: "Qwen3.5 Plus", tiers: [], release: "2026-02-16" },
      "qwen3.6-plus": { cost: { cacheRead: 0.05, cacheWrite: 0.625, input: 0.5, output: 3 }, name: "Qwen3.6 Plus", tiers: [], release: "2026-04-02" },
      "qwen3.6-plus-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Qwen3.6 Plus Free", tiers: [], release: "2026-04-02" },
      "qwen3.8-flash": { cost: { cacheRead: 0.016, cacheWrite: 0.2, input: 0.15, output: 0.47 }, name: "Qwen3.8 Flash", tiers: [], release: "2026-08-26" },
      "qwen3.8-max": { cost: { cacheRead: 0.25, cacheWrite: 2.5, input: 2, output: 6 }, name: "Qwen3.8 Max", tiers: [], release: "2026-08-03" },
      "qwen3.8-omni-flash": { cost: { cacheRead: 0.014, cacheWrite: 0.113, input: 0.113, output: 0.382 }, name: "Qwen3.8 Omni Flash", tiers: [], release: "2026-09-17" },
      "qwen4-max-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Qwen4 Max Free", tiers: [], release: "2026-11-16" },
      "ring-2.6-1t-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Ring 2.6 1T Free", tiers: [], release: "2026-05-14" },
      "seaglass-alpha-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Seaglass Alpha Free", tiers: [], release: "2026-11-26" },
      "space-bunny-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Space Bunny Free", tiers: [], release: "2026-09-23" },
      "step-5-preview-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Step 5 Preview Free", tiers: [], release: "2026-09-16" },
      "subq-savant-1.4": { cost: { cacheRead: 0.01, cacheWrite: 0.1, input: 0.1, output: 0.5 }, name: "SubQ Savant 1.4", tiers: [], release: "2026-12-25" },
      "subq-savant-1.4-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "SubQ Savant 1.4 Free", tiers: [], release: "2026-12-04" },
      "subq-savant-1.5": { cost: { cacheRead: 0.01, cacheWrite: 0.1, input: 0.1, output: 0.5 }, name: "SubQ Savant 1.5", tiers: [], release: "2026-12-25" },
      "tidepool-alpha-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Tidepool Alpha Free", tiers: [], release: "2026-11-18" },
      "tinsel-alpha-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Tinsel Alpha Free", tiers: [], release: "2026-12-04" },
      "trinity-large-preview-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Trinity Large Preview", tiers: [], release: "2026-01-27" },
      "x-preview-f-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Ox Alpha Free (Unlimited)", tiers: [], release: "2026-08-21" }
    } },
    "opencode-go": { name: "OpenCode Go", source: "OpenCode Go card", models: {
      "beam-contributor": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Beam Contributor", tiers: [], release: "2026-12-01" },
      "beam-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Beam Free", tiers: [], release: "2026-10-05" },
      "cat-jam-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Cat Jam Free", tiers: [], release: "2026-10-12" },
      "claude-haiku-5-5": { cost: { cacheRead: 0.01, cacheWrite: 0.125, input: 0.1, output: 0.5 }, name: "Claude Haiku 5.5", tiers: [{ cost: { cacheRead: 0.05, cacheWrite: 0.625, input: 0.5, output: 2.5 }, minContext: 1e5 }], release: "2026-10-07" },
      "crouton-alpha-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Crouton Alpha Free", tiers: [], release: "2026-11-03" },
      "deepseek-v4-pro": { cost: { cacheRead: 0.022, cacheWrite: 0.66, input: 0.66, output: 1.98 }, name: "DeepSeek V4 Pro", tiers: [], release: "2026-04-24" },
      "deepseek-v4.1-flash": { cost: { cacheRead: 0.003, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "DeepSeek V4.1 Flash 1214", tiers: [], release: "2026-12-14" },
      "deepseek-v4.1-flash-fast": { cost: { cacheRead: 0.006, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "DeepSeek V4.1 Flash 1214 Fast", tiers: [], release: "2026-12-15" },
      "gemini-4-argon": { cost: { cacheRead: 0.2, cacheWrite: 4, input: 4, output: 20 }, name: "Gemini 4 Argon", tiers: [], release: "2026-10-13" },
      "gemini-4-argon-contributor": { cost: { cacheRead: 0.2, cacheWrite: 4, input: 4, output: 20 }, name: "Gemini 4 Argon Contributor", tiers: [], release: "2026-10-13" },
      "glm-5.2": { cost: { cacheRead: 0.26, cacheWrite: 1.4, input: 1.4, output: 4.4 }, name: "GLM-5.2", tiers: [], release: "2026-06-16" },
      "glm-5.3": { cost: { cacheRead: 0.26, cacheWrite: 1.4, input: 1.4, output: 4.4 }, name: "GLM-5.3", tiers: [], release: "2026-08-14" },
      "glm-5.3-fast": { cost: { cacheRead: 0.52, cacheWrite: 2.8, input: 2.8, output: 8.8 }, name: "GLM-5.3 Fast", tiers: [], release: "2026-12-20" },
      "glm-5.3-flash": { cost: { cacheRead: 0.03, cacheWrite: 0.15, input: 0.15, output: 0.5 }, name: "GLM-5.3-Flash", tiers: [], release: "2026-08-26" },
      "glm-5.4": { cost: { cacheRead: 0.26, cacheWrite: 1.4, input: 1.4, output: 4.4 }, name: "GLM-5.4", tiers: [], release: "2026-12-03" },
      "gpt-5.6-luna": { cost: { cacheRead: 0.02, cacheWrite: 0.25, input: 0.2, output: 1.2 }, name: "GPT-5.6 Luna", tiers: [{ cost: { cacheRead: 0.04, cacheWrite: 0.5, input: 0.4, output: 1.8 }, minContext: 272000 }], release: "2026-07-09" },
      "gpt-6-luna": { cost: { cacheRead: 0.01, cacheWrite: 0.125, input: 0.1, output: 0.5 }, name: "GPT-6 Luna", tiers: [{ cost: { cacheRead: 0.02, cacheWrite: 0.25, input: 0.2, output: 0.75 }, minContext: 272000 }], release: "2026-09-22" },
      "grok-4.7": { cost: { cacheRead: 0.5, cacheWrite: 2, input: 2, output: 6 }, name: "Grok 4.7", tiers: [{ cost: { cacheRead: 1, cacheWrite: 4, input: 4, output: 12 }, minContext: 200000 }], release: "2026-09-21" },
      "hungerg-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "HungerG Free", tiers: [], release: "2026-11-24" },
      hy3: { cost: { cacheRead: 0.035, cacheWrite: 0.14, input: 0.14, output: 0.58 }, name: "Hy3", tiers: [], release: "2026-07-06" },
      hy4: { cost: { cacheRead: 0.042, cacheWrite: 0.834, input: 0.834, output: 2.501 }, name: "Hy4", tiers: [], release: "2026-11-04" },
      "hy4-flash": { cost: { cacheRead: 0.003, cacheWrite: 0.07, input: 0.07, output: 0.281 }, name: "Hy4.1 flash", tiers: [], release: "2026-11-30" },
      "hy4-preview": { cost: { cacheRead: 0.042, cacheWrite: 0.834, input: 0.834, output: 2.501 }, name: "Hy4 preview", tiers: [], release: "2026-08-28" },
      "iceman-contributor-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Iceman Contributor Free", tiers: [], release: "2026-10-24" },
      "kimi-k3": { cost: { cacheRead: 0.3, cacheWrite: 3, input: 3, output: 15 }, name: "Kimi K3", tiers: [], release: "2026-07-16" },
      "kimi-k3.1-pro": { cost: { cacheRead: 0.2, cacheWrite: 2, input: 2, output: 10 }, name: "Kimi K3.1 Pro", tiers: [], release: "2026-10-23" },
      "kimi-k3.1-pro-fast": { cost: { cacheRead: 0.4, cacheWrite: 4, input: 4, output: 20 }, name: "Kimi K3.1 Pro Fast", tiers: [], release: "2026-12-20" },
      "kimi-k3.2-flash": { cost: { cacheRead: 0.006, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "Kimi K3.2 Flash", tiers: [], release: "2026-12-22" },
      "longcat-2.0": { cost: { cacheRead: 0.006, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "LongCat-2.0", tiers: [], release: "2026-06-30" },
      "longcat-2.5": { cost: { cacheRead: 0.006, cacheWrite: 0, input: 0.3, output: 1.2 }, name: "LongCat-2.5", tiers: [], release: "2026-11-02" },
      "longcat-2.5-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "LongCat 2.5 Free", tiers: [], release: "2026-11-02" },
      "longcat-2.5-preview-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "LongCat 2.5 Preview Free", tiers: [], release: "2026-09-25" },
      "mimo-v2.5": { cost: { cacheRead: 0.0028, cacheWrite: 0.14, input: 0.14, output: 0.28 }, name: "MiMo V2.5", tiers: [], release: "2026-04-22" },
      "mimo-v2.5-pro": { cost: { cacheRead: 0.003625, cacheWrite: 0.435, input: 0.435, output: 0.87 }, name: "MiMo V2.5 Pro", tiers: [], release: "2026-04-22" },
      "mimo-v2.6-flash": { cost: { cacheRead: 0.0028, cacheWrite: 0.14, input: 0.14, output: 0.28 }, name: "MiMo-V2.6-Flash", tiers: [], release: "2026-09-22" },
      "mimo-v2.6-pro": { cost: { cacheRead: 0.003625, cacheWrite: 0.435, input: 0.435, output: 0.87 }, name: "MiMo-V2.6-Pro", tiers: [], release: "2026-09-22" },
      "minimax-m2.7": { cost: { cacheRead: 0.06, cacheWrite: 0.375, input: 0.3, output: 1.2 }, name: "MiniMax-M2.7", tiers: [], release: "2026-03-18" },
      "minimax-m3": { cost: { cacheRead: 0.06, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "MiniMax-M3", tiers: [{ cost: { cacheRead: 0.12, cacheWrite: 0.6, input: 0.6, output: 2.4 }, minContext: 512000 }], release: "2026-06-01" },
      "minimax-m3.1-flash": { cost: { cacheRead: 0.015, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "MiniMax M3.1 Flash", tiers: [], release: "2026-10-19" },
      "minimax-m3.1-flash-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "MiniMax M3.1 Flash Free", tiers: [], release: "2026-10-19" },
      "minimax-m4": { cost: { cacheRead: 0.05, cacheWrite: 0.8, input: 0.8, output: 3.1 }, name: "MiniMax M4", tiers: [], release: "2026-12-03" },
      "muse-ember-1.1": { cost: { cacheRead: 0.002, cacheWrite: 0.07, input: 0.07, output: 0.35 }, name: "Muse Ember 1.1", tiers: [], release: "2026-12-16" },
      "muse-ember-1.1-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Muse Ember 1.1 Free", tiers: [], release: "2026-12-09" },
      "muse-spark-1.2-contributor": { cost: { cacheRead: 0.002, cacheWrite: 0.1, input: 0.1, output: 0.2 }, name: "Muse Spark 1.2 Contributor", tiers: [], release: "2026-08-05" },
      "muse-spark-1.3-contributor": { cost: { cacheRead: 0.002, cacheWrite: 0.1, input: 0.1, output: 0.2 }, name: "Muse Spark 1.3 Contributor", tiers: [], release: "2026-09-02" },
      "qwen3.7-plus": { cost: { cacheRead: 0.04, cacheWrite: 0.5, input: 0.4, output: 1.6 }, name: "Qwen3.7 Plus", tiers: [{ cost: { cacheRead: 0.12, cacheWrite: 1.5, input: 1.2, output: 4.8 }, minContext: 256000 }], release: "2026-06-02" },
      "qwen3.8-flash": { cost: { cacheRead: 0.016, cacheWrite: 0.2, input: 0.15, output: 0.47 }, name: "Qwen3.8 Flash", tiers: [], release: "2026-08-26" },
      "qwen3.8-max": { cost: { cacheRead: 0.25, cacheWrite: 2.5, input: 2, output: 6 }, name: "Qwen3.8 Max", tiers: [], release: "2026-08-03" },
      "qwen4-max": { cost: { cacheRead: 0.075, cacheWrite: 1.875, input: 1.5, output: 4.5 }, name: "Qwen4 Max", tiers: [], release: "2026-11-16" },
      "space-bunny": { cost: { cacheRead: 0.03, cacheWrite: 0, input: 0.15, output: 0.6 }, name: "Space Bunny", tiers: [], release: "2026-09-23" },
      "step-5": { cost: { cacheRead: 0.1, cacheWrite: 1, input: 1, output: 2.7 }, name: "Step 5", tiers: [], release: "2026-12-01" },
      "step-5-preview": { cost: { cacheRead: 0.1, cacheWrite: 1, input: 1, output: 2.7 }, name: "Step 5 Preview", tiers: [], release: "2026-09-16" },
      "step-5-preview-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Step 5 Preview Free", tiers: [], release: "2026-09-16" },
      "subq-savant-1.4": { cost: { cacheRead: 0.01, cacheWrite: 0.1, input: 0.1, output: 0.5 }, name: "SubQ Savant 1.4", tiers: [], release: "2026-12-22" },
      "subq-savant-1.4-free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "SubQ Savant 1.4 Free", tiers: [], release: "2026-12-06" },
      "subq-savant-1.5": { cost: { cacheRead: 0.01, cacheWrite: 0.1, input: 0.1, output: 0.5 }, name: "SubQ Savant 1.5", tiers: [], release: "2026-12-22" }
    } },
    commandcode: { name: "Command Code", source: "Command Code list", models: {
      "MiniMaxAI/MiniMax-M2.5": { cost: { cacheRead: 0.03, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "MiniMax-M2.5", tiers: [], release: "2026-02-12" },
      "MiniMaxAI/MiniMax-M2.7": { cost: { cacheRead: 0.06, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "MiniMax-M2.7", tiers: [], release: "2026-03-18" },
      "MiniMaxAI/MiniMax-M3": { cost: { cacheRead: 0.06, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "MiniMax-M3", tiers: [], release: "2026-06-01" },
      "Qwen/Qwen3.6-Plus": { cost: { cacheRead: 0.1, cacheWrite: 0.5, input: 0.5, output: 3 }, name: "Qwen3.6 Plus", tiers: [], release: "2026-04-02" },
      "Qwen/Qwen3.7-Flash": { cost: { cacheRead: 0.006, cacheWrite: 0.038, input: 0.03, output: 0.13 }, name: "Qwen3.7 Flash", tiers: [{ cost: { cacheRead: 0.02, cacheWrite: 0.125, input: 0.1, output: 0.4 }, minContext: 32000 }, { cost: { cacheRead: 0.04, cacheWrite: 0.25, input: 0.2, output: 0.8 }, minContext: 256000 }], release: "2026-07-15" },
      "Qwen/Qwen3.7-Max": { cost: { cacheRead: 0.5, cacheWrite: 3.13, input: 2.5, output: 7.5 }, name: "Qwen3.7 Max", tiers: [], release: "2026-05-21" },
      "Qwen/Qwen3.7-Plus": { cost: { cacheRead: 0.08, cacheWrite: 0.5, input: 0.4, output: 1.6 }, name: "Qwen3.7 Plus", tiers: [{ cost: { cacheRead: 0.24, cacheWrite: 1.5, input: 1.2, output: 4.8 }, minContext: 256000 }], release: "2026-06-02" },
      "Qwen/Qwen3.8-27B": { cost: { cacheRead: 0.04, cacheWrite: 0.4, input: 0.4, output: 3 }, name: "Qwen3.8 27B", tiers: [], release: "2026-08-14" },
      "Qwen/Qwen3.8-Flash": { cost: { cacheRead: 0.016, cacheWrite: 0.16, input: 0.16, output: 0.47 }, name: "Qwen3.8 Flash", tiers: [], release: "2026-08-26" },
      "Qwen/Qwen3.8-Max": { cost: { cacheRead: 0.25, cacheWrite: 2.5, input: 2, output: 6 }, name: "Qwen3.8 Max", tiers: [], release: "2026-08-03" },
      "Qwen/Qwen3.8-Max-0902": { cost: { cacheRead: 0.25, cacheWrite: 2, input: 2, output: 6 }, name: "Qwen3.8 Max 0902", tiers: [], release: "2026-09-02" },
      "Qwen/Qwen3.8-Max-Prime": { cost: { cacheRead: 0.5, cacheWrite: 5, input: 4, output: 12 }, name: "Qwen 3.8 Max Prime", tiers: [], release: "2026-09-23" },
      "Qwen/Qwen3.8-Omni-Flash": { cost: { cacheRead: 0.016, cacheWrite: 0.15, input: 0.15, output: 0.47 }, name: "Qwen3.8 Omni Flash", tiers: [], release: "2026-09-17" },
      "claude-fable-5": { cost: { cacheRead: 1, cacheWrite: 12.5, input: 10, output: 50 }, name: "Claude Fable 5", tiers: [], release: "2026-06-09" },
      "claude-fable-5-1": { cost: { cacheRead: 0.25, cacheWrite: 12.5, input: 10, output: 50 }, name: "Claude Fable 5.1", tiers: [], release: "2026-09-01" },
      "claude-haiku-4-5-20251001": { cost: { cacheRead: 0.1, cacheWrite: 1.25, input: 1, output: 5 }, name: "Claude Haiku 4.5", tiers: [], release: "2025-10-15" },
      "claude-haiku-5-5": { cost: { cacheRead: 0.01, cacheWrite: 0.125, input: 0.1, output: 0.5 }, name: "Claude Haiku 5.5", tiers: [{ cost: { cacheRead: 0.05, cacheWrite: 0.625, input: 0.5, output: 2.5 }, minContext: 1e5 }], release: "2026-10-07" },
      "claude-opus-4-7": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 25 }, name: "Claude Opus 4.7", tiers: [], release: "2026-04-16" },
      "claude-opus-4-8": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 25 }, name: "Claude Opus 4.8", tiers: [], release: "2026-05-28" },
      "claude-opus-5": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 25 }, name: "Claude Opus 5", tiers: [], release: "2026-07-24" },
      "claude-opus-5-5": { cost: { cacheRead: 0.2, cacheWrite: 5, input: 4, output: 20 }, name: "Claude Opus 5.5", tiers: [], release: "2026-09-22" },
      "claude-sonnet-4-6": { cost: { cacheRead: 0.3, cacheWrite: 3.75, input: 3, output: 15 }, name: "Claude Sonnet 4.6", tiers: [], release: "2026-02-17" },
      "claude-sonnet-5": { cost: { cacheRead: 0.2, cacheWrite: 2.5, input: 2, output: 10 }, name: "Claude Sonnet 5", tiers: [], release: "2026-06-30" },
      "claude-sonnet-5-5": { cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 10 }, name: "Claude Sonnet 5.5", tiers: [], release: "2026-09-28" },
      "deepseek/deepseek-v4-flash": { cost: { cacheRead: 0.003, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "DeepSeek V4 Flash", tiers: [], release: "2026-04-24" },
      "deepseek/deepseek-v4-flash-fast": { cost: { cacheRead: 0.07, cacheWrite: 0.28, input: 0.28, output: 0.56 }, name: "DeepSeek V4 Flash Fast", tiers: [], release: "2026-04-24" },
      "deepseek/deepseek-v4-flash-vision-exp": { cost: { cacheRead: 0.003, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "DeepSeek V4 Flash Vision Exp", tiers: [], release: "2026-08-21" },
      "deepseek/deepseek-v4-pro": { cost: { cacheRead: 0.022, cacheWrite: 0.66, input: 0.66, output: 1.98 }, name: "DeepSeek V4 Pro", tiers: [], release: "2026-04-24" },
      "deepseek/deepseek-v4.1-flash": { cost: { cacheRead: 0.003, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "DeepSeek V4.1 Flash", tiers: [], release: "2026-09-10" },
      "deepseek/deepseek-v4.1-flash-fast": { cost: { cacheRead: 0.016, cacheWrite: 0.16, input: 0.16, output: 0.58 }, name: "DeepSeek V4.1 Flash Fast", tiers: [], release: "2026-09-10" },
      "google/gemini-3.1-flash-lite": { cost: { cacheRead: 0.03, cacheWrite: 0.25, input: 0.25, output: 1.5 }, name: "Gemini 3.1 Flash Lite", tiers: [], release: "2026-05-07" },
      "google/gemini-3.5-flash": { cost: { cacheRead: 0.15, cacheWrite: 1.5, input: 1.5, output: 9 }, name: "Gemini 3.5 Flash", tiers: [], release: "2026-05-19" },
      "google/gemini-3.5-flash-lite": { cost: { cacheRead: 0.03, cacheWrite: 0.3, input: 0.3, output: 2.5 }, name: "Gemini 3.5 Flash Lite", tiers: [], release: "2026-07-21" },
      "google/gemini-3.6-flash": { cost: { cacheRead: 0.15, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Gemini 3.6 Flash", tiers: [], release: "2026-07-21" },
      "google/gemini-3.7-flash": { cost: { cacheRead: 0.15, cacheWrite: 0.08334, input: 1.5, output: 7.5 }, name: "Gemini 3.7 Flash", tiers: [], release: "2026-08-13" },
      "google/gemini-3.8-flash": { cost: { cacheRead: 0.15, cacheWrite: 1.5, input: 1.5, output: 7.5 }, name: "Gemini 3.8 Flash", tiers: [], release: "2026-09-02" },
      "google/gemini-4-argon": { cost: { cacheRead: 0.1, cacheWrite: 2, input: 2, output: 10 }, name: "Gemini 4 Argon", tiers: [], release: "2026-10-13" },
      "gpt-5.3-codex": { cost: { cacheRead: 0.5, cacheWrite: 0, input: 2, output: 8 }, name: "GPT-5.3 Codex", tiers: [], release: "2026-02-05" },
      "gpt-5.4": { cost: { cacheRead: 0.25, cacheWrite: 0, input: 2.5, output: 15 }, name: "GPT-5.4", tiers: [], release: "2026-03-05" },
      "gpt-5.4-mini": { cost: { cacheRead: 0.075, cacheWrite: 0, input: 0.75, output: 4.5 }, name: "GPT-5.4 mini", tiers: [], release: "2026-03-17" },
      "gpt-5.5": { cost: { cacheRead: 0.5, cacheWrite: 0, input: 5, output: 30 }, name: "GPT-5.5", tiers: [], release: "2026-04-23" },
      "gpt-5.6-luna": { cost: { cacheRead: 0.02, cacheWrite: 0.25, input: 0.2, output: 1.2 }, name: "GPT-5.6 Luna", tiers: [{ cost: { cacheRead: 0.04, cacheWrite: 0.5, input: 0.4, output: 1.8 }, minContext: 272000 }], release: "2026-07-09" },
      "gpt-5.6-sol": { cost: { cacheRead: 0.5, cacheWrite: 6.25, input: 5, output: 30 }, name: "GPT-5.6 Sol", tiers: [{ cost: { cacheRead: 1, cacheWrite: 12.5, input: 10, output: 45 }, minContext: 272000 }], release: "2026-07-09" },
      "gpt-5.6-terra": { cost: { cacheRead: 0.2, cacheWrite: 2.5, input: 2, output: 12 }, name: "GPT-5.6 Terra", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 5, input: 4, output: 18 }, minContext: 272000 }], release: "2026-07-09" },
      "gpt-6-astra": { cost: { cacheRead: 1, cacheWrite: 12.5, input: 10, output: 50 }, name: "GPT-6 Astra", tiers: [{ cost: { cacheRead: 2, cacheWrite: 25, input: 20, output: 75 }, minContext: 272000 }], release: "2026-09-04" },
      "gpt-6-luna": { cost: { cacheRead: 0.01, cacheWrite: 0.125, input: 0.1, output: 0.5 }, name: "GPT-6 Luna", tiers: [{ cost: { cacheRead: 0.02, cacheWrite: 0.25, input: 0.2, output: 0.75 }, minContext: 272000 }], release: "2026-09-22" },
      "gpt-6-sol": { cost: { cacheRead: 0.2, cacheWrite: 2.5, input: 2, output: 10 }, name: "GPT-6 Sol", tiers: [{ cost: { cacheRead: 0.4, cacheWrite: 5, input: 4, output: 15 }, minContext: 272000 }], release: "2026-09-22" },
      "gpt-6.1-sol": { cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 10 }, name: "GPT-6.1 Sol", tiers: [{ cost: { cacheRead: 0.2, cacheWrite: 5, input: 4, output: 15 }, minContext: 272000 }], release: "2026-09-29" },
      "gpt-6.1-terra": { cost: { cacheRead: 0.05, cacheWrite: 1.25, input: 1, output: 5 }, name: "GPT-6.1 Terra", tiers: [{ cost: { cacheRead: 0.1, cacheWrite: 2.5, input: 2, output: 7.5 }, minContext: 272000 }], release: "2026-10-26" },
      "inclusionai/ling-3.1-flash": { cost: { cacheRead: 0.06, cacheWrite: 0.3, input: 0.3, output: 0.9 }, name: "Ling 3.1 Flash", tiers: [], release: "2026-09-29" },
      "meituan/LongCat-2.0": { cost: { cacheRead: 0.006, cacheWrite: 0.3, input: 0.3, output: 1.2 }, name: "LongCat-2.0", tiers: [], release: "2026-06-30" },
      "meta/muse-ember-1.1": { cost: { cacheRead: 0.002, cacheWrite: 0.07, input: 0.07, output: 0.35 }, name: "Muse Ember 1.1", tiers: [], release: "2026-12-08" },
      "meta/muse-spark-1.1": { cost: { cacheRead: 0.15, cacheWrite: 1.25, input: 1.25, output: 4.25 }, name: "Muse Spark 1.1", tiers: [], release: "2026-04-08" },
      "meta/muse-spark-1.2": { cost: { cacheRead: 0.15, cacheWrite: 1.25, input: 1.25, output: 4.25 }, name: "Muse Spark 1.2", tiers: [], release: "2026-08-05" },
      "meta/muse-spark-1.3": { cost: { cacheRead: 0.15, cacheWrite: 1.25, input: 1.25, output: 4.25 }, name: "Muse Spark 1.3", tiers: [], release: "2026-09-02" },
      "meta/muse-spark-open": { cost: { cacheRead: 0.15, cacheWrite: 1.25, input: 1.25, output: 4.25 }, name: "Muse Spark Open", tiers: [], release: "2026-10-15" },
      "meta/muse-wonder-1.0": { cost: { cacheRead: 0.2, cacheWrite: 4, input: 4, output: 20 }, name: "Muse Wonder", tiers: [], release: "2026-10-12" },
      "minimax/minimax-m3.1-flash": { cost: { cacheRead: 0.015, cacheWrite: 0.15, input: 0.15, output: 0.6 }, name: "MiniMax-M3.1-Flash", tiers: [], release: "2026-10-19" },
      "mistral/mistral-large-4": { cost: { cacheRead: 0.14, cacheWrite: 1.36, input: 1.36, output: 4.18 }, name: "Mistral Large 4", tiers: [], release: "2026-10-05" },
      "moonshotai/Kimi-K2.5": { cost: { cacheRead: 0.1, cacheWrite: 0.6, input: 0.6, output: 3 }, name: "Kimi K2.5", tiers: [], release: "2026-01-27" },
      "moonshotai/Kimi-K2.6": { cost: { cacheRead: 0.16, cacheWrite: 0.95, input: 0.95, output: 4 }, name: "Kimi K2.6", tiers: [], release: "2026-04-20" },
      "moonshotai/Kimi-K2.7-Code": { cost: { cacheRead: 0.19, cacheWrite: 0.95, input: 0.95, output: 4 }, name: "Kimi K2.7 Code", tiers: [], release: "2026-06-12" },
      "moonshotai/Kimi-K2.7-Code-Highspeed": { cost: { cacheRead: 0.38, cacheWrite: 1.9, input: 1.9, output: 8 }, name: "Kimi K2.7 Code Highspeed", tiers: [], release: "2026-06-12" },
      "moonshotai/Kimi-K3": { cost: { cacheRead: 0.3, cacheWrite: 3, input: 3, output: 15 }, name: "Kimi K3", tiers: [], release: "2026-07-16" },
      "moonshotai/Kimi-K3.1-Pro": { cost: { cacheRead: 0.2, cacheWrite: 2, input: 2, output: 10 }, name: "Kimi K3.1 Pro", tiers: [], release: "2026-10-23" },
      "nvidia/nemotron-3-ultra-550b-a55b": { cost: { cacheRead: 0.12, cacheWrite: 0.6, input: 0.6, output: 2.4 }, name: "Nemotron 3 Ultra 550B A55B", tiers: [], release: "2026-06-04" },
      "nvidia/nemotron-3.5-super-vl": { cost: { cacheRead: 0.04, cacheWrite: 0.2, input: 0.2, output: 0.5 }, name: "Nemotron 3.5 Super VL 120B A12B", tiers: [], release: "2026-10-15" },
      "ornith/ornith-1.5-122b": { cost: { cacheRead: 0.02, cacheWrite: 0.16, input: 0.16, output: 0.64 }, name: "Ornith 1.5 122B", tiers: [], release: "2026-10-20" },
      "sakana/fugu-ultra": { cost: { cacheRead: 0.5, cacheWrite: 5, input: 5, output: 30 }, name: "Fugu Ultra", tiers: [], release: "2026-06-15" },
      "stealth/glyph-cluster:free": { cost: { cacheRead: 0, cacheWrite: 0, input: 0, output: 0 }, name: "Glyph Cluster", tiers: [], release: "2026-10-07" },
      "stepfun/Step-3.5-Flash": { cost: { cacheRead: 0.02, cacheWrite: 0.09, input: 0.09, output: 0.3 }, name: "Step 3.5 Flash", tiers: [], release: "2026-01-29" },
      "stepfun/Step-3.7-Flash": { cost: { cacheRead: 0.04, cacheWrite: 0.2, input: 0.2, output: 1.15 }, name: "Step 3.7 Flash", tiers: [], release: "2026-05-29" },
      "stepfun/Step-5-Preview": { cost: { cacheRead: 0.05, cacheWrite: 1, input: 1, output: 2.7 }, name: "Step 5 Preview", tiers: [], release: "2026-09-16" },
      "tencent/hy3-paid": { cost: { cacheRead: 0.035, cacheWrite: 0.14, input: 0.14, output: 0.58 }, name: "Hy3", tiers: [], release: "2026-07-06" },
      "tencent/hy4": { cost: { cacheRead: 0.042, cacheWrite: 0.834, input: 0.834, output: 2.501 }, name: "Hy4", tiers: [], release: "2026-11-04" },
      "tencent/hy4-flash": { cost: { cacheRead: 0.003, cacheWrite: 0.07, input: 0.07, output: 0.281 }, name: "Hy4 flash", tiers: [], release: "2026-11-16" },
      "tencent/hy4-preview": { cost: { cacheRead: 0.042, cacheWrite: 0.834, input: 0.834, output: 2.501 }, name: "Hy4 preview", tiers: [], release: "2026-08-28" },
      "thinkingmachines/inkling": { cost: { cacheRead: 0.17, cacheWrite: 1, input: 1, output: 4.05 }, name: "Inkling", tiers: [], release: "2026-07-15" },
      "thinkingmachines/inkling-small": { cost: { cacheRead: 0.1, cacheWrite: 0.5, input: 0.5, output: 1.2 }, name: "Inkling Small", tiers: [], release: "2026-07-30" },
      "xai/grok-4.5": { cost: { cacheRead: 0.5, cacheWrite: 2, input: 2, output: 6 }, name: "Grok 4.5", tiers: [], release: "2026-07-08" },
      "xai/grok-4.6": { cost: { cacheRead: 0.5, cacheWrite: 2, input: 2, output: 6 }, name: "Grok 4.6", tiers: [{ cost: { cacheRead: 1, cacheWrite: 4, input: 4, output: 12 }, minContext: 200000 }], release: "2026-08-12" },
      "xai/grok-4.7": { cost: { cacheRead: 0.5, cacheWrite: 2, input: 2, output: 6 }, name: "Grok 4.7", tiers: [{ cost: { cacheRead: 1, cacheWrite: 4, input: 4, output: 12 }, minContext: 200000 }], release: "2026-09-21" },
      "xiaomi/mimo-v2.6-flash": { cost: { cacheRead: 0.0028, cacheWrite: 0.14, input: 0.14, output: 0.28 }, name: "MiMo-V2.6-Flash", tiers: [], release: "2026-09-22" },
      "xiaomi/mimo-v2.6-pro": { cost: { cacheRead: 0.0036, cacheWrite: 0.435, input: 0.435, output: 0.87 }, name: "MiMo-V2.6-Pro", tiers: [], release: "2026-09-22" },
      "xiaomi/mimo-v2.6-pro-ultraspeed": { cost: { cacheRead: 0.036, cacheWrite: 4.35, input: 4.35, output: 8.7 }, name: "MiMo-V2.6-Pro-UltraSpeed", tiers: [], release: "2026-09-22" },
      "z-ai/glm-5.3-flash": { cost: { cacheRead: 0.03, cacheWrite: 0.15, input: 0.15, output: 0.5 }, name: "GLM-5.3-Flash", tiers: [], release: "2026-08-26" },
      "z-ai/glm-5.3-flashx": { cost: { cacheRead: 0.075, cacheWrite: 0.37, input: 0.37, output: 1.25 }, name: "GLM-5.3-FlashX", tiers: [], release: "2026-09-18" },
      "zai-org/GLM-5": { cost: { cacheRead: 0.2, cacheWrite: 1, input: 1, output: 3.2 }, name: "GLM-5", tiers: [], release: "2026-02-12" },
      "zai-org/GLM-5.2": { cost: { cacheRead: 0.26, cacheWrite: 1.4, input: 1.4, output: 4.4 }, name: "GLM-5.2", tiers: [], release: "2026-06-16" },
      "zai-org/GLM-5.2-Fast": { cost: { cacheRead: 0.5, cacheWrite: 3, input: 3, output: 10.25 }, name: "GLM-5.2-Fast", tiers: [], release: "2026-06-16" },
      "zai-org/GLM-5.3": { cost: { cacheRead: 0.26, cacheWrite: 1.4, input: 1.4, output: 4.4 }, name: "GLM-5.3", tiers: [], release: "2026-08-14" }
    } }
  }
};

// service/prices.ts
var PLAN_ROUTES = new Map(Object.entries(PRICE_BOOK.aliases.providers));
var EXACT = new Map;
var BARE = new Map;
for (const [provider, { models }] of Object.entries(PRICE_BOOK.providers)) {
  for (const [id, { cost }] of Object.entries(models)) {
    const price = [cost.input, cost.output, cost.cacheRead, cost.cacheWrite];
    const lower = id.toLowerCase();
    EXACT.set(`${provider}/${lower}`, price);
    const tail = lower.slice(lower.lastIndexOf("/") + 1);
    if (!BARE.has(tail))
      BARE.set(tail, price);
  }
}
var resolveListPrice = (provider, model) => {
  const route = (provider ?? "").trim().toLowerCase();
  const aliases = PRICE_BOOK.aliases.models;
  const raw = model.trim().toLowerCase();
  const id = Object.hasOwn(aliases, route) && Object.hasOwn(aliases[route], raw) ? aliases[route][raw] : raw;
  if (!id)
    return null;
  const native = PLAN_ROUTES.get(route);
  const exact = native !== undefined ? EXACT.get(`${native}/${id}`) : route ? EXACT.get(`${route}/${id}`) : undefined;
  if (exact)
    return exact;
  return BARE.get(id.slice(id.lastIndexOf("/") + 1)) ?? null;
};
var listValue = (price, use) => {
  const [input, output, read, write] = price;
  return (use.input * input + use.cacheRead * (read ?? input) + use.cacheWrite * (write ?? input) + (use.output + use.reasoning) * output) / 1e6;
};

// shared/chart.js
function ratesOf(steps) {
  let tokens = 0;
  let ms = 0;
  let peak = 0;
  let peakAt = null;
  for (const step of steps ?? []) {
    if (!step?.tps || step.tps <= 0 || step.aborted)
      continue;
    tokens += step.tokens;
    ms += step.ms;
    if (step.tps > peak) {
      peak = step.tps;
      peakAt = typeof step.at === "number" ? step.at : null;
    }
  }
  return { avg: ms > 0 ? tokens / ms * 1000 : 0, peak, peakAt };
}

// shared/pricing.js
var UTC_WEEKDAY = {
  windows: [
    [1, 4],
    [6, 10]
  ],
  label: "01:00–04:00 and 06:00–10:00 UTC, Mon–Fri",
  holidays: null
};
var CN_HOLIDAY_RANGES = [
  ["2026-01-01", "2026-01-03"],
  ["2026-02-15", "2026-02-23"],
  ["2026-04-04", "2026-04-06"],
  ["2026-05-01", "2026-05-05"],
  ["2026-06-19", "2026-06-21"],
  ["2026-09-25", "2026-09-27"],
  ["2026-10-01", "2026-10-07"]
];
function holidaySet(ranges) {
  const days = new Set;
  for (const [start, end] of ranges) {
    const from = Date.parse(`${start}T00:00:00Z`);
    const to = Date.parse(`${end}T00:00:00Z`);
    for (let at = from;at <= to; at += 86400000) {
      days.add(new Date(at).toISOString().slice(0, 10));
    }
  }
  return days;
}
var UTC_WEEKDAY_CN = {
  windows: UTC_WEEKDAY.windows,
  label: "01:00–04:00 and 06:00–10:00 UTC, Mon–Fri, excluding Chinese public holidays",
  holidays: holidaySet(CN_HOLIDAY_RANGES),
  holidayYear: 2026
};
var flash = (schedule) => ({
  schedule,
  peakMultiplier: 2,
  offPeak: { input: 0.15, output: 0.6, cacheRead: 0.003 },
  peak: { input: 0.3, output: 1.2, cacheRead: 0.006 }
});
var pro = (schedule) => ({
  schedule,
  peakMultiplier: 2,
  offPeak: { input: 0.66, output: 1.98, cacheRead: 0.022 },
  peak: { input: 1.32, output: 3.96, cacheRead: 0.044 }
});
var TIME_TARIFFS = {
  "opencode-go/deepseek-v4.1-flash": flash(UTC_WEEKDAY),
  "opencode-go/deepseek-v4-pro": pro(UTC_WEEKDAY),
  "deepseek/deepseek-flash": flash(UTC_WEEKDAY_CN),
  "deepseek/deepseek-v4-flash": flash(UTC_WEEKDAY_CN),
  "deepseek/deepseek-v4-flash-vision-exp": flash(UTC_WEEKDAY_CN),
  "deepseek/deepseek-v4-pro": pro(UTC_WEEKDAY_CN)
};
function timeTariff(provider, model) {
  if (!provider || !model)
    return null;
  return TIME_TARIFFS[`${provider}/${model}`] ?? null;
}
function isPeakAt(at, schedule = UTC_WEEKDAY) {
  const date = new Date(Number(at));
  if (!Number.isFinite(date.getTime()))
    return false;
  const day = date.getUTCDay();
  if (day === 0 || day === 6)
    return false;
  const minute = date.getUTCHours() * 60 + date.getUTCMinutes();
  if (!schedule.windows.some(([start, end]) => minute >= start * 60 && minute < end * 60))
    return false;
  if (schedule.holidays?.has(date.toISOString().slice(0, 10)))
    return false;
  return true;
}
var pick = (rates) => ({ input: rates.input, output: rates.output, cacheRead: rates.cacheRead });
var scale = (rates, factor) => ({
  input: Math.round(rates.input * factor * 1e6) / 1e6,
  output: Math.round(rates.output * factor * 1e6) / 1e6,
  cacheRead: Math.round(rates.cacheRead * factor * 1e6) / 1e6
});
function tariffTiers(tariff, rates = null) {
  const card = {
    source: "card",
    offPeak: { ...tariff.offPeak },
    peak: { ...tariff.peak }
  };
  if (!rates)
    return card;
  const near = (a, b) => Math.abs(a - b) <= Math.max(0.000001, Math.abs(b) * 0.01);
  const matches = (side) => near(rates.input, side.input) && near(rates.output, side.output) && near(rates.cacheRead, side.cacheRead);
  const atPeak = matches(tariff.peak);
  const atOffPeak = matches(tariff.offPeak);
  if (atPeak && !atOffPeak) {
    return { source: "recovered", offPeak: scale(rates, 1 / tariff.peakMultiplier), peak: pick(rates) };
  }
  if (atOffPeak) {
    return { source: "recovered", offPeak: pick(rates), peak: scale(rates, tariff.peakMultiplier) };
  }
  return card;
}

// shared/price-resolve.js
var FAMILIES = ["opus", "sonnet", "haiku", "fable"];
var LAB_PREFIX = { "claude-": "anthropic", "gpt-": "openai" };
var EIGHT = 0.000000001;
function tierRate(cost, minContext) {
  return { cacheRead: cost.cacheRead ?? 0, cacheWrite: cost.cacheWrite ?? 0, input: cost.input, minContext, output: cost.output };
}
function usableOverride(entry) {
  if (!entry)
    return null;
  for (const key of ["input", "output", "cacheRead", "cacheWrite"]) {
    const value = entry[key];
    if (!Number.isFinite(value) || value < 0)
      return null;
  }
  return entry;
}
function activeTier(card, promptTokens) {
  if (!card?.tiers?.length)
    return null;
  let active = null;
  for (const tier of card.tiers) {
    if (tier.minContext <= promptTokens)
      active = tier;
  }
  return active;
}
function bareId(model) {
  const cut = model.indexOf("/");
  return cut === -1 ? model : model.slice(cut + 1);
}
var cardIndexCache = new WeakMap;
var nativeIndexCache = new WeakMap;
var AMBIGUOUS = Symbol("ambiguous");
function indexCards(cards) {
  let cached = cardIndexCache.get(cards);
  if (cached)
    return cached;
  const byLower = new Map;
  const byBare = new Map;
  for (const id of Object.keys(cards)) {
    const lower = id.toLowerCase();
    byLower.set(lower, byLower.has(lower) ? AMBIGUOUS : id);
    const bare = bareId(lower);
    byBare.set(bare, byBare.has(bare) ? AMBIGUOUS : id);
  }
  cached = { byLower, byBare };
  cardIndexCache.set(cards, cached);
  return cached;
}
function resolvePrice(book, { provider, model, promptTokens = 0, at = Date.now(), overrides = null } = {}) {
  if (!book?.providers || !provider || !model)
    return null;
  const aliases = book.aliases ?? {};
  const priceProvider = aliases.providers?.[provider] ?? provider;
  const cards = book.providers[priceProvider]?.models;
  if (cards && cards[model])
    return finish(book, priceProvider, model, cards[model], "exact", promptTokens, at, overrides);
  if (cards) {
    const idx = indexCards(cards);
    const sameId = idx.byLower.get(model.toLowerCase());
    if (sameId && sameId !== AMBIGUOUS) {
      return finish(book, priceProvider, sameId, cards[sameId], "exact", promptTokens, at, overrides);
    }
  }
  const aliasId = aliases.models?.[provider]?.[model];
  if (aliasId && cards?.[aliasId]) {
    return finish(book, priceProvider, aliasId, cards[aliasId], "alias", promptTokens, at, overrides);
  }
  if (cards) {
    const idx = indexCards(cards);
    const bare = bareId(model.toLowerCase());
    const bareMatch = idx.byBare.get(bare);
    if (bareMatch === AMBIGUOUS)
      return null;
    if (bareMatch) {
      return finish(book, priceProvider, bareMatch, cards[bareMatch], "bare", promptTokens, at, overrides);
    }
    if (FAMILIES.includes(model)) {
      const family = Object.keys(cards).filter((id) => id.startsWith(`claude-${model}-`)).sort((a, b) => (cards[a].release ?? "").localeCompare(cards[b].release ?? "") || a.localeCompare(b));
      const latest = family[family.length - 1];
      if (latest)
        return finish(book, priceProvider, latest, cards[latest], "family", promptTokens, at, overrides);
    }
  }
  if (priceProvider === "commandcode") {
    for (const [prefix, lab] of Object.entries(LAB_PREFIX)) {
      if (!model.startsWith(prefix))
        continue;
      const labCards = book.providers[lab]?.models;
      const target = labCards && (labCards[model] ? model : bareId(model));
      if (labCards?.[target]) {
        const resolved = finish(book, lab, target, labCards[target], "lab", promptTokens, at, overrides);
        resolved.source = `Command Code via ${book.providers[lab].source}`;
        return resolved;
      }
    }
  }
  let native = nativeIndexCache.get(book);
  if (!native) {
    native = new Map;
    for (const [route, entry] of Object.entries(book.providers)) {
      for (const [id, card] of Object.entries(entry.models)) {
        const key = id.split("/").at(-1).toLowerCase();
        if (!native.has(key))
          native.set(key, { route, id, card });
      }
    }
    nativeIndexCache.set(book, native);
  }
  const match = native.get(model.split("/").at(-1).toLowerCase());
  return match ? finish(book, match.route, match.id, match.card, "native", promptTokens, at, overrides) : null;
}
function finish(book, priceProvider, model, card, match, promptTokens, at, overrides) {
  const base = card.cost ?? {};
  const tier = activeTier(card, promptTokens);
  let rates = {
    cacheRead: base.cacheRead ?? 0,
    cacheWrite: base.cacheWrite ?? 0,
    input: base.input,
    output: base.output,
    ...tier ? tier.cost : {}
  };
  let timeTier = null;
  let timeHours = null;
  const override = usableOverride(overrides?.[`${priceProvider}/${model}`]);
  let finalMatch = match;
  let finalSource = book.providers[priceProvider]?.source ?? null;
  let finalTier = tier ? { minContext: tier.minContext, rates: tierRate(tier.cost, tier.minContext) } : null;
  if (override) {
    rates = { cacheRead: override.cacheRead, cacheWrite: override.cacheWrite, input: override.input, output: override.output };
    finalMatch = "override";
    finalSource = "manual override";
    finalTier = null;
  } else {
    const tariff = timeTariff(priceProvider, model);
    if (tariff) {
      const onPeak = isPeakAt(at, tariff.schedule);
      timeTier = onPeak ? "peak" : "off-peak";
      timeHours = tariff.schedule.label;
      const side = onPeak ? tariff.peak : tariff.offPeak;
      rates = { cacheRead: side.cacheRead ?? 0, cacheWrite: 0, input: side.input, output: side.output };
      finalTier = null;
    }
  }
  return {
    checkedAt: book.checkedAt ?? null,
    match: finalMatch,
    model,
    name: card.name ?? model,
    provider: priceProvider,
    rates: { ...rates },
    release: card.release ?? null,
    source: finalSource,
    tier: finalTier,
    timeHours,
    timeTier
  };
}
function isFree(price) {
  return Boolean(price) && ["input", "output", "cacheRead", "cacheWrite"].every((key) => price.rates[key] === 0);
}
function priceStep(book, step, { provider = null, model = null, overrides = null } = {}) {
  const stepProvider = step.provider ?? provider;
  const stepModel = step.model ?? model;
  const generated = step.tokens ?? 0;
  const freshInput = Math.max(0, (step.total ?? 0) - generated);
  const cacheRead = step.cacheRead ?? 0;
  const cacheWrite = step.cacheWrite ?? 0;
  const prompt = freshInput + cacheRead + cacheWrite;
  const consumed = prompt + generated;
  const price = resolvePrice(book, { at: step.at, model: stepModel, overrides, promptTokens: prompt, provider: stepProvider });
  const apiCost = price ? (freshInput * price.rates.input + generated * price.rates.output + cacheRead * price.rates.cacheRead + cacheWrite * price.rates.cacheWrite) / 1e6 : null;
  return {
    apiCost,
    at: step.at ?? null,
    billed: step.cost ?? 0,
    cacheRead,
    cacheWrite,
    consumed,
    freshInput,
    generated,
    group: price ? `${price.provider}/${price.model}` : `${stepProvider ?? "?"}/${stepModel ?? "?"}`,
    model: stepModel,
    price,
    provider: stepProvider,
    unpriced: price === null
  };
}
function computeApiValue(book, steps, { turnStartedAt = null, provider = null, model = null, overrides = null } = {}) {
  const timelineAt = [];
  const timelineApi = [];
  const timelineBilled = [];
  const groups = new Map;
  let total = 0;
  let lastTurn = 0;
  let billedTotal = 0;
  let billedLastTurn = 0;
  let pricedConsumed = 0;
  let totalConsumed = 0;
  let pricedSteps = 0;
  let freeSteps = 0;
  for (const step of steps) {
    const row = priceStep(book, step, { model, overrides, provider });
    timelineAt.push(step.at ?? 0);
    timelineApi.push(row.apiCost);
    timelineBilled.push(row.billed);
    totalConsumed += row.consumed;
    billedTotal += row.billed;
    if (!row.unpriced) {
      pricedSteps += 1;
      total += row.apiCost;
      pricedConsumed += row.consumed;
      if (isFree(row.price))
        freeSteps += 1;
    }
    if (turnStartedAt != null && (step.at ?? 0) >= turnStartedAt) {
      billedLastTurn += row.billed;
      if (!row.unpriced)
        lastTurn += row.apiCost;
    }
    let group = groups.get(row.group);
    if (!group) {
      group = {
        apiValue: 0,
        apiValueBilled: 0,
        billed: 0,
        billedPriced: 0,
        cacheRead: 0,
        cacheWrite: 0,
        consumed: 0,
        freshInput: 0,
        generated: 0,
        match: row.price?.match ?? null,
        model: row.price?.model ?? row.model,
        name: row.price?.name ?? null,
        price: row.price,
        priced: 0,
        pricedConsumed: 0,
        provider: row.price?.provider ?? row.provider,
        source: row.price?.source ?? null,
        steps: 0
      };
      groups.set(row.group, group);
    }
    group.steps += 1;
    group.billed += row.billed;
    group.consumed += row.consumed;
    group.freshInput += row.freshInput;
    group.generated += row.generated;
    group.cacheRead += row.cacheRead;
    group.cacheWrite += row.cacheWrite;
    if (!row.unpriced) {
      group.priced += 1;
      group.pricedConsumed += row.consumed;
      group.apiValue += row.apiCost;
      if (row.billed > 0) {
        group.apiValueBilled += row.apiCost;
        group.billedPriced += row.billed;
      }
      group.match = row.price.match;
      group.price = row.price;
      group.name = row.price.name ?? row.price.model;
      group.source = row.price.source;
    }
  }
  let ordered = true;
  for (let index = 1;index < timelineAt.length; index += 1) {
    if (timelineAt[index] < timelineAt[index - 1]) {
      ordered = false;
      break;
    }
  }
  let turnTotals;
  if (ordered) {
    const count = timelineAt.length;
    const at = Float64Array.from(timelineAt);
    const apiCum = new Float64Array(count);
    const billedCum = new Float64Array(count);
    const pricedCum = new Uint32Array(count);
    let apiSum = 0;
    let billedSum = 0;
    let priced = 0;
    for (let index = 0;index < count; index += 1) {
      apiSum += timelineApi[index] ?? 0;
      if (timelineApi[index] !== null)
        priced++;
      billedSum += timelineBilled[index];
      apiCum[index] = apiSum;
      billedCum[index] = billedSum;
      pricedCum[index] = priced;
    }
    turnTotals = (from) => {
      if (from == null || count === 0)
        return { api: 0, billed: 0, priced: 0, lowerBound: false };
      let low = 0;
      let high = count;
      while (low < high) {
        const mid = low + high >>> 1;
        if (at[mid] < from)
          low = mid + 1;
        else
          high = mid;
      }
      const priced = pricedCum[count - 1] - (low > 0 ? pricedCum[low - 1] : 0);
      return {
        priced,
        lowerBound: priced < count - low,
        api: apiCum[count - 1] - (low > 0 ? apiCum[low - 1] : 0),
        billed: billedCum[count - 1] - (low > 0 ? billedCum[low - 1] : 0)
      };
    };
  } else {
    turnTotals = (from) => {
      let api = 0;
      let billed = 0;
      let priced = 0;
      let lowerBound = false;
      if (from == null)
        return { api, billed, priced, lowerBound };
      for (let index = 0;index < timelineAt.length; index += 1) {
        if (timelineAt[index] < from)
          continue;
        if (timelineApi[index] === null)
          lowerBound = true;
        else {
          api += timelineApi[index];
          priced++;
        }
        billed += timelineBilled[index];
      }
      return { api, billed, priced, lowerBound };
    };
  }
  const coverage = totalConsumed > 0 ? pricedConsumed / totalConsumed : pricedSteps > 0 ? 1 : 0;
  const lowerBound = coverage < 1 - EIGHT;
  const drifted = [];
  for (const group of groups.values()) {
    if (group.priced === 0)
      continue;
    group.coverage = group.consumed > 0 ? group.pricedConsumed / group.consumed : 0;
    group.rates = group.price?.rates ?? null;
    group.timeTier = group.price?.timeTier ?? null;
    group.tier = group.price?.tier ?? null;
    group.drift = null;
    if (group.billedPriced > 0 && group.apiValueBilled > 0) {
      const relative = (group.apiValueBilled - group.billedPriced) / group.billedPriced;
      if (Math.abs(relative) > 0.01) {
        group.drift = relative;
        drifted.push({ model: group.model, relative });
      }
    }
  }
  const models = [...groups.values()].filter((group) => group.priced > 0).map((group) => ({
    apiValue: group.apiValue,
    billed: group.billed,
    consumed: group.consumed,
    coverage: group.coverage,
    drift: group.drift,
    match: group.match,
    model: group.model,
    name: group.name,
    provider: group.provider,
    rates: group.rates,
    source: group.source,
    steps: group.steps,
    tier: group.tier,
    timeTier: group.timeTier,
    tokens: { cacheRead: group.cacheRead, cacheWrite: group.cacheWrite, generated: group.generated, input: group.freshInput }
  })).sort((a, b) => b.apiValue - a.apiValue || a.model.localeCompare(b.model));
  const unpriced = [...groups.values()].filter((group) => group.priced === 0).map((group) => ({ consumed: group.consumed, model: group.model, provider: group.provider }));
  drifted.sort((a, b) => Math.abs(b.relative) - Math.abs(a.relative));
  const billedTouched = billedTotal > 0;
  const allFree = pricedSteps > 0 && freeSteps === pricedSteps;
  let priceNote = null;
  if (pricedSteps === 0)
    priceNote = "noPrice";
  else if (lowerBound)
    priceNote = "partial";
  else if (drifted.length)
    priceNote = "drift";
  else if (allFree)
    priceNote = "free";
  else if (!billedTouched && total > 0)
    priceNote = "noBilledCost";
  return {
    billed: {
      effective: totalConsumed > 0 ? billedTotal / totalConsumed : null,
      lastTurn: billedLastTurn,
      perMillion: totalConsumed > 0 ? billedTotal / totalConsumed * 1e6 : null,
      total: billedTotal
    },
    coverage,
    drift: drifted[0] ?? null,
    effective: total > 0 && (coverage === 1 ? totalConsumed : pricedConsumed) > 0 ? total / (coverage === 1 ? totalConsumed : pricedConsumed) : null,
    lastTurn: pricedSteps === 0 ? null : lastTurn,
    lowerBound,
    models,
    perMillion: total > 0 && (coverage === 1 ? totalConsumed : pricedConsumed) > 0 ? total / (coverage === 1 ? totalConsumed : pricedConsumed) * 1e6 : null,
    priceNote,
    pricedSteps,
    pricedTokens: pricedConsumed,
    turnTotals,
    total: pricedSteps === 0 ? null : total,
    totalTokens: totalConsumed,
    unpriced
  };
}

// service/src/speed.js
var LOCAL_ENGINE_PROVIDERS = new Set(["splash", "splash-qwen", "splash-meta", "llama-swap", "llama-server", "llama.cpp", "omlx"]);
var TOKEN_WINDOW_MIN_MS = 150;
var MAX_PLAUSIBLE_TOKENS_PER_SECOND = 5000;
var BURST_WINDOW_MS = 1000;
var NO_ENGINE_MODELS = new Set;
var generationMs = (startedAt, firstTokenAt, endAt) => {
  const whole = Math.max(0, endAt - startedAt);
  const stream = firstTokenAt ? endAt - firstTokenAt : 0;
  return stream >= BURST_WINDOW_MS && stream < whole ? stream : whole;
};
var plausibleRate = (tokens, ms) => {
  if (!(ms >= 1))
    return null;
  const tps = tokens / (ms / 1000);
  return tps > MAX_PLAUSIBLE_TOKENS_PER_SECOND ? null : tps;
};
var isLocalStep = (provider, model, engineModels = NO_ENGINE_MODELS) => LOCAL_ENGINE_PROVIDERS.has(provider ?? "") || engineModels.has(model);
var tokenWindowRate = (tokens, windowMs, local) => {
  if (local || !(tokens > 0) || !(windowMs >= TOKEN_WINDOW_MIN_MS))
    return null;
  return plausibleRate(tokens, windowMs);
};
function stepSpeed(step, { now, engineModels = NO_ENGINE_MODELS, engineWaitMs = 0 }) {
  if (step.engine)
    return { tps: step.engine.tps, tokens: step.engine.tokens, source: "engine" };
  if (!step.settled || !step.startObserved || step.endAt === null)
    return null;
  if (engineModels.has(step.model) && now - step.endAt < engineWaitMs)
    return null;
  const tokens = step.output + step.reasoning;
  if (!(tokens > 0))
    return null;
  const tps = tokenWindowRate(tokens, generationMs(step.startAt, step.firstTokenAt, step.streamedAt ?? step.endAt) - (step.toolMs ?? 0), isLocalStep(step.provider, step.model, engineModels));
  return tps === null ? null : { tps, tokens, source: "tokens" };
}
var wantsEngineFigure = (shown, key) => !(shown?.source === "engine" && shown.key === key);

// service/src/reading.js
var READING_MAX_MS = 10 * 60000;
var READING_PROGRESS_FRESH_MS = 5000;
var time = (value) => typeof value === "number" && Number.isFinite(value) && value > 0 ? value : null;
function usualStart(steps, provider, model) {
  if (!provider || !model)
    return null;
  const waits = [];
  for (let i = steps.length - 1;i >= 0 && waits.length < 50; i--) {
    const step = steps[i];
    if (step.model === model && step.provider === provider && !step.aborted && time(step.ttftMs) && step.ttftMs < READING_MAX_MS)
      waits.push(step.ttftMs);
  }
  if (waits.length < 5)
    return null;
  waits.sort((a, b) => a - b);
  const mid = Math.floor(waits.length / 2);
  const usualMs = waits.length % 2 ? waits[mid] : (waits[mid - 1] + waits[mid]) / 2;
  const p90 = waits[Math.ceil(waits.length * 0.9) - 1];
  return { usualMs, slowMs: Math.max(p90, usualMs + 1000) };
}
function readingWindow(input) {
  const now = time(input?.now);
  if (now === null)
    return null;
  const step = input.step ?? null;
  if (input.toolActive === true || input.waiting === true)
    return null;
  if (step && step.firstCharAt !== null && step.endAt === null)
    return null;
  const open = step !== null && step.endAt === null;
  if (input.busy !== true && !open)
    return null;
  const anchors = [];
  const progress = input.progress ?? null;
  if (progress && Number.isFinite(progress.timeMs) && Number.isFinite(progress.observedAt)) {
    const engineStart = progress.observedAt - progress.timeMs;
    if (engineStart > 0)
      anchors.push(engineStart);
  }
  const known = [input.toolEndedAt, input.stepEndedAt, input.lastCharAt, step?.startAt, input.turnExecAt, input.turnStartedAt];
  for (const value of known) {
    const at = time(value);
    if (at !== null)
      anchors.push(at);
  }
  if (anchors.length === 0)
    return null;
  const since = Math.min(Math.max(...anchors), now);
  const fresh = progress !== null && Number.isFinite(progress.observedAt) && progress.observedAt <= now + 1000 && now - progress.observedAt <= READING_PROGRESS_FRESH_MS;
  const share = fresh && Number.isFinite(progress.total) && progress.total > 0 && Number.isFinite(progress.processed) ? Math.min(1, Math.max(0, progress.processed / progress.total)) : null;
  const newTokens = fresh && Number.isFinite(progress.total) && progress.total > 0 ? Math.max(0, progress.total - (Number.isFinite(progress.cache) ? progress.cache : 0)) : null;
  if (now - since > READING_MAX_MS)
    return null;
  return { since, newTokens, share };
}

// service/src/collector.js
var HISTORY_PAGES = 20;
var HISTORY_PAGE_SIZE = 100;
var MAX_STEPS = 1000;
var SERIES_POINTS = 240;
var LONG_POINTS = 300;
var LONG_MIN_POINTS = 61;
var SERIES_INTERVAL_MS = 250;
var LONG_BUCKET_MS = 1000;
var LIVE_WINDOW_MS = 3000;
var PACE_WINDOW_MS = 5000;
var PACE_SWAY = 0.25;
var SILENT_AFTER_MS = 700;
var DEFAULT_CHARS_PER_TOKEN = 0.28;
var TOOL_CHARS_MAX = 200;
var SUBAGENT_RANK = { streaming: 0, tool: 1, "waiting-permission": 2, "waiting-question": 2 };
var ROSTER_CAP = 200;
var ROSTER_TTL_MS = 60 * 60000;
var WIDE_POINTS = 360;
var WIDE_BUCKET_MS = 1e4;
var LIVE_TYPES = new Set([
  "session.execution.started",
  "session.execution.succeeded",
  "session.execution.failed",
  "session.execution.interrupted",
  "session.step.started",
  "session.step.first-token",
  "session.step.streamed",
  "session.step.ended",
  "session.step.failed",
  "session.text.started",
  "session.text.delta",
  "session.text.ended",
  "session.reasoning.started",
  "session.reasoning.delta",
  "session.reasoning.ended",
  "session.tool.input.started",
  "session.tool.input.delta",
  "session.tool.input.ended",
  "session.tool.called",
  "session.tool.success",
  "session.tool.failed",
  "session.compaction.started",
  "session.compaction.ended",
  "session.compaction.failed",
  "session.usage.updated",
  "session.usage.recorded",
  "permission.asked",
  "permission.replied",
  "form.created",
  "form.replied",
  "form.cancelled"
]);
function usualTop(derived, key, provider, model) {
  derived.topByModel ??= new Map;
  if (derived.topByModel.has(key))
    return derived.topByModel.get(key);
  const rates = [];
  for (let i = derived.steps.length - 1;i >= 0 && rates.length < 60; i -= 1) {
    const step = derived.steps[i];
    if (step.tps > 0 && !step.aborted && step.model === model && step.provider === provider)
      rates.push(step.tps);
  }
  rates.sort((a, b) => a - b);
  const top = rates.length ? rates[Math.floor((rates.length - 1) * 0.9)] : null;
  derived.topByModel.set(key, top);
  return top;
}
var emptyTotals = () => ({
  input: 0,
  output: 0,
  reasoning: 0,
  cacheRead: 0,
  cacheWrite: 0,
  cost: 0,
  steps: 0
});
function createCollector(id, pace = new Map) {
  return {
    id,
    pace,
    parentId: null,
    title: null,
    watched: false,
    watchedAt: 0,
    lineageAt: 0,
    lineageTriedAt: 0,
    lineageLoading: false,
    model: null,
    provider: null,
    status: "idle",
    pendingTools: 0,
    runningTools: new Map,
    toolNames: new Map,
    compacting: null,
    engineFigures: new Map,
    error: null,
    totals: emptyTotals(),
    estimatedReasoning: 0,
    totalsFrom: "history",
    steps: [],
    stepsSeq: 0,
    knownSteps: 0,
    series: [],
    seriesLong: [],
    seriesWide: [],
    chars: [],
    charsPerToken: DEFAULT_CHARS_PER_TOKEN,
    stream: null,
    deltaParts: new Set,
    turnActive: false,
    turnStartedAt: 0,
    turnStartTriedAt: 0,
    turnStartLoading: false,
    ttftMs: null,
    lastTtftMs: null,
    lastStep: null,
    historyAt: 0,
    historyPartial: false,
    historyCut: false,
    historyTriedAt: 0,
    loading: null,
    derived: null,
    touchedAt: Date.now()
  };
}
function wantsEvent(type) {
  return LIVE_TYPES.has(type);
}
var callIdOf = (data) => {
  for (const key of ["callID", "id", "toolCallID"]) {
    if (typeof data[key] === "string" && data[key])
      return data[key];
  }
  return "";
};
var TOOL_MAP_MAX = 64;
var dropOldest = (map) => {
  if (map.size > TOOL_MAP_MAX)
    map.delete(map.keys().next().value);
};
function rememberToolName(collector, data) {
  const id = callIdOf(data);
  if (!id || typeof data.name !== "string" || !data.name)
    return;
  collector.toolNames.delete(id);
  collector.toolNames.set(id, data.name.slice(0, 64));
  dropOldest(collector.toolNames);
}
function startTool(collector, data, at) {
  const id = callIdOf(data) || `anon:${at}:${collector.runningTools.size}`;
  collector.runningTools.set(id, { name: collector.toolNames.get(id) ?? null, since: at });
  dropOldest(collector.runningTools);
}
function finishTool(collector, data) {
  const id = callIdOf(data);
  if (id) {
    collector.toolNames.delete(id);
    collector.runningTools.delete(id);
    return;
  }
  const oldest = collector.runningTools.keys().next().value;
  if (oldest !== undefined) {
    collector.runningTools.delete(oldest);
    collector.toolNames.delete(oldest);
  }
}
function clearTools(collector) {
  collector.pendingTools = 0;
  collector.runningTools.clear();
}
function sessionGone(collector) {
  collector.status = "idle";
  collector.turnActive = false;
  collector.stream = null;
  clearTools(collector);
  collector.compacting = null;
}
function noteEngineFigure(collector, stepId, tps) {
  if (!stepId || !(tps > 0))
    return false;
  collector.engineFigures.delete(stepId);
  collector.engineFigures.set(stepId, tps);
  dropOldest(collector.engineFigures);
  const step = collector.steps.find((item) => item.id === stepId);
  if (!step || !(step.tokens > 0))
    return false;
  step.tps = Math.round(tps * 10) / 10;
  step.ms = Math.round(step.tokens / tps * 1000);
  collector.stepsSeq += 1;
  return true;
}
function doingOf(collector, now) {
  if (collector.compacting)
    return { kind: "compaction", ms: Math.max(0, now - collector.compacting.since) };
  let newest = null;
  for (const entry of collector.runningTools.values()) {
    if (!newest || entry.since >= newest.since)
      newest = entry;
  }
  return newest ? { kind: "tool", name: newest.name, ms: Math.max(0, now - newest.since) } : null;
}
function partKey(type, data) {
  const kind = type.includes("reasoning") ? "reasoning" : type.includes("tool.input") ? "tool" : "text";
  return `${kind}:${data.assistantMessageID ?? ""}:${data.ordinal ?? data.id ?? ""}`;
}
var kindOf = (type) => type.includes("reasoning") ? "thought" : type.includes("tool.input") ? "tool" : "text";
var routeKey = (route) => `${route?.provider ?? ""}/${route?.model ?? ""}`;
function notePart(stream, type, data, at) {
  if (!stream || !/^session\.(text|reasoning|tool\.input)\./.test(type))
    return;
  const key = partKey(type, data), shown = stream.shown[kindOf(type)];
  if (type.endsWith(".ended")) {
    if (stream.openParts.delete(key) && shown?.from) {
      shown.ms += Math.max(0, at - shown.from);
      shown.from = null;
    }
    if (stream.openParts.size === 0)
      stream.silentSince ??= at;
    return;
  }
  if (stream.openParts.has(key))
    return;
  stream.openParts.add(key);
  if (shown)
    shown.from ??= at;
  if (stream.silentSince || !stream.shownSince)
    stream.shownSince = at;
  stream.silentSince = null;
}
var silentFor = (stream, now) => stream?.silentSince && !stream.streamedAt && now - stream.silentSince >= SILENT_AFTER_MS ? stream.silentSince : null;
function learnPace(collector, step, shown) {
  if (!(step.tps > 0) || !(step.ms >= BURST_WINDOW_MS))
    return;
  const key = routeKey(step), known = collector.pace.get(key) ?? { tps: step.tps };
  if (step.at <= known.at)
    return;
  known.at = step.at;
  known.tps = known.tps * 0.6 + Math.min(known.tps * 2, step.tps) * 0.4;
  for (const kind in shown) {
    const { chars, ms } = shown[kind];
    if (!(chars >= 20) || !(ms >= 400))
      continue;
    const worth = Math.min(30, Math.max(0.02, step.tps * ms / 1000 / chars));
    known[kind] = known[kind] === undefined ? worth : known[kind] * 0.7 + worth * 0.3;
  }
  collector.pace.set(key, known);
}
function addChars(collector, type, data, at) {
  const delta = type.endsWith(".delta");
  let n;
  if (delta) {
    n = typeof data.delta === "string" ? data.delta.length : 0;
  } else if (type === "session.tool.input.ended") {
    if (typeof data.text === "string")
      n = data.text.length;
    else if (typeof data.input === "string")
      n = data.input.length;
    else if (data.input !== undefined && data.input !== null)
      n = JSON.stringify(data.input).length;
    else
      n = 0;
  } else {
    n = typeof data.text === "string" ? data.text.length : 0;
  }
  if (!n)
    return;
  const parts = collector.stream ? collector.stream.deltaParts ??= new Set : collector.deltaParts ??= new Set;
  const key = partKey(type, data);
  if (!delta && parts.has(key))
    return;
  if (delta)
    parts.add(key);
  if (collector.stream && (type === "session.reasoning.delta" || type === "session.reasoning.ended") && (!data.assistantMessageID || !collector.stream.messageID || collector.stream.messageID === data.assistantMessageID)) {
    collector.stream.reasoningChars += n;
  }
  const shown = collector.stream?.shown[kindOf(type)];
  if (shown)
    shown.chars += n;
  const isTool = type === "session.tool.input.delta" || type === "session.tool.input.ended";
  if (isTool) {
    if (!collector.stream)
      return;
    collector.stream.toolCharsRaw += n;
    const toolKey = typeof data.id === "string" ? data.id : "tool";
    const used = collector.stream.toolChars.get(toolKey) ?? 0;
    const capped = Math.min(n, Math.max(0, TOOL_CHARS_MAX - used));
    collector.stream.toolChars.set(toolKey, used + capped);
    addWindowChars(collector, data, capped, at, n, "tool");
    return;
  }
  addWindowChars(collector, data, n, at, n, kindOf(type));
}
function addWindowChars(collector, data, windowN, at, rawN = windowN, kind = "text") {
  if (collector.stream) {
    if (typeof data.assistantMessageID === "string" && !collector.stream.messageID) {
      collector.stream.messageID = data.assistantMessageID;
    }
    if (!data.assistantMessageID || !collector.stream.messageID || collector.stream.messageID === data.assistantMessageID) {
      collector.stream.chars += rawN;
    }
  }
  if (windowN > 0) {
    const previous = collector.chars[collector.chars.length - 1];
    const t = previous && previous.t > at ? previous.t : at;
    collector.chars.push({ t, n: windowN, kind });
    const floor = t - LIVE_WINDOW_MS * 2;
    while (collector.chars.length && collector.chars[0].t < floor)
      collector.chars.shift();
  }
}
function noteFirstOutput(collector, type, at) {
  if (!collector.stream)
    return;
  const isOutput = type === "session.step.first-token" || type === "session.text.started" || type === "session.text.delta" || type === "session.reasoning.started" || type === "session.reasoning.delta" || type === "session.tool.input.started" || type === "session.tool.input.delta";
  if (!isOutput)
    return;
  if (collector.stream.firstOutputAt && type !== "session.step.first-token")
    return;
  if (type === "session.step.first-token")
    at = collector.stream.firstTokenAt;
  collector.stream.firstOutputAt = at;
  const startedAt = collector.stream.started;
  collector.ttftMs = startedAt ? Math.max(0, at - startedAt) : null;
}
function charsInWindow(collector, now) {
  let sum = 0;
  for (let i = collector.chars.length - 1;i >= 0; i -= 1) {
    const bucket = collector.chars[i];
    if (now - bucket.t > LIVE_WINDOW_MS)
      break;
    sum += bucket.n;
  }
  return sum;
}
function tokensInWindow(collector, now, pace) {
  let sum = 0;
  for (let i = collector.chars.length - 1;i >= 0; i -= 1) {
    const bucket = collector.chars[i];
    if (now - bucket.t > PACE_WINDOW_MS || bucket.t < collector.stream.shownSince)
      break;
    sum += bucket.n * (pace[bucket.kind] ?? collector.charsPerToken);
  }
  return sum;
}
function sameShape(tokens) {
  return {
    input: tokens?.input ?? 0,
    output: tokens?.output ?? 0,
    reasoning: tokens?.reasoning ?? 0,
    cacheRead: tokens?.cache?.read ?? 0,
    cacheWrite: tokens?.cache?.write ?? 0
  };
}
function calibrate(collector, chars, tokens, allowOverOne = false) {
  if (!chars || !tokens)
    return;
  const ratio = tokens / chars;
  if (!Number.isFinite(ratio) || ratio <= 0)
    return;
  const clamped = Math.min(allowOverOne ? 6 : 1, Math.max(0.02, ratio));
  collector.charsPerToken = collector.charsPerToken * 0.7 + clamped * 0.3;
}
function raisedTotals(current, shape, cost = null, steps = null) {
  return {
    input: Math.max(current.input, shape.input),
    output: Math.max(current.output, shape.output),
    reasoning: Math.max(current.reasoning, shape.reasoning),
    cacheRead: Math.max(current.cacheRead, shape.cacheRead),
    cacheWrite: Math.max(current.cacheWrite, shape.cacheWrite),
    cost: Math.max(current.cost, typeof cost === "number" ? cost : current.cost),
    steps: typeof steps === "number" ? Math.max(current.steps, steps) : current.steps
  };
}
function applyRecord(collector, record) {
  if (!record)
    return;
  const updated = record.time?.updated ?? record.time?.created;
  if (typeof updated === "number" && updated > (collector.recordUpdatedAt ?? 0)) {
    collector.recordUpdatedAt = updated;
  }
  if (typeof record.title === "string" && record.title)
    collector.title = record.title;
  if (typeof record.model?.id === "string")
    collector.model = record.model.id;
  if (typeof record.model?.providerID === "string")
    collector.provider = record.model.providerID;
  const busy = record.time?.busy;
  const idle = record.time?.idle;
  const working = Boolean(busy && (!idle || busy > idle));
  if (!working && collector.compacting && typeof idle === "number" && idle > collector.compacting.since) {
    collector.compacting = null;
  }
  if (working) {
    if (collector.status === "idle")
      collector.status = "streaming";
    collector.turnActive = true;
  } else if (collector.status !== "failed") {
    const staleStream = Boolean(collector.stream && idle && collector.stream.startedAt && idle > collector.stream.startedAt);
    if (!collector.stream || staleStream) {
      collector.status = "idle";
      collector.turnActive = false;
      collector.stream = null;
      clearTools(collector);
    }
  }
  const tokens = record.tokens;
  if (!tokens)
    return;
  collector.totals = raisedTotals(collector.totals, sameShape(tokens), record.cost);
  collector.totalsFrom = "usage";
}
function pushStep(collector, step) {
  if (!(step.total > 0 || step.cacheRead > 0 || step.cacheWrite > 0 || step.cost > 0))
    return;
  collector.stepsSeq += 1;
  collector.steps.push(step);
  if (collector.steps.length > MAX_STEPS)
    collector.steps.splice(0, collector.steps.length - MAX_STEPS);
}
function partSpan(message) {
  const parts = Array.isArray(message?.content) ? message.content : [];
  let start = 0;
  let end = 0;
  let tool = false;
  for (const part of parts) {
    const time = part?.time ?? {};
    if (part?.type === "text" || part?.type === "reasoning") {
      if (typeof time.created === "number" && (!start || time.created < start))
        start = time.created;
      if (typeof time.completed === "number" && time.completed > end)
        end = time.completed;
    } else if (part?.type === "tool") {
      tool = true;
      if (typeof time.created === "number" && (!start || time.created < start))
        start = time.created;
    }
  }
  if (tool && !end && typeof message?.time?.streamed === "number")
    end = message.time.streamed;
  return start && end && end > start ? { start, end } : null;
}
function stepFromMessage(message, estReasoning = 0) {
  const tokens = message?.tokens;
  const created = message?.time?.created;
  const streamed = message?.time?.streamed;
  if (!tokens || typeof created !== "number")
    return null;
  const output = (tokens.output ?? 0) + (tokens.reasoning ?? 0);
  const span = partSpan(message);
  const firstToken = message.time.firstToken ?? span?.start ?? null;
  const endAt = typeof streamed === "number" ? streamed : span?.end ?? created;
  const ms = generationMs(created, firstToken, endAt);
  const model = typeof message.model?.id === "string" ? message.model.id : null;
  const provider = typeof message.model?.providerID === "string" ? message.model.providerID : null;
  const rate = tokenWindowRate(output, ms, isLocalStep(provider, model));
  return {
    id: message.id,
    at: typeof streamed === "number" ? streamed : created,
    model,
    provider,
    tokens: output,
    total: (tokens.input ?? 0) + output,
    cost: typeof message.cost === "number" ? message.cost : 0,
    cacheRead: tokens.cache?.read ?? 0,
    cacheWrite: tokens.cache?.write ?? 0,
    ms,
    tps: rate === null ? null : Math.round(rate * 10) / 10,
    ttftMs: firstToken ? Math.max(0, firstToken - created) : null,
    aborted: Boolean(message.error),
    measured: true,
    estReasoning
  };
}
async function loadHistory(collector, apiGet, deadline = 0, { stepsOnly = false } = {}) {
  if (collector.loading)
    return collector.loading;
  collector.historyTriedAt = Date.now();
  const run = (async () => {
    const messages = [];
    let cursor = null;
    let complete = true;
    let cutByDeadline = false;
    for (let page = 0;page < HISTORY_PAGES; page += 1) {
      if (deadline && Date.now() > deadline) {
        complete = false;
        cutByDeadline = true;
        break;
      }
      const query = new URLSearchParams({ type: "assistant", limit: String(HISTORY_PAGE_SIZE) });
      if (cursor)
        query.set("cursor", cursor);
      else
        query.set("order", "desc");
      const answer = await apiGet(`/api/session/${encodeURIComponent(collector.id)}/message?${query.toString()}`);
      const data = Array.isArray(answer?.data) ? answer.data : [];
      messages.push(...data);
      cursor = answer?.cursor?.next ?? null;
      if (!cursor || data.length === 0)
        break;
    }
    if (cursor)
      complete = false;
    messages.sort((a, b) => (a?.time?.created ?? 0) - (b?.time?.created ?? 0));
    const totals = emptyTotals();
    const steps = [];
    let calibChars = 0;
    let calibTokens = 0;
    let hasReportedReasoning = false;
    let histEstReasoning = 0;
    for (const message of messages) {
      if (message?.type !== "assistant" || !message.tokens)
        continue;
      const shape = sameShape(message.tokens);
      totals.input += shape.input;
      totals.output += shape.output;
      totals.reasoning += shape.reasoning;
      totals.cacheRead += shape.cacheRead;
      totals.cacheWrite += shape.cacheWrite;
      totals.cost += typeof message.cost === "number" ? message.cost : 0;
      totals.steps += 1;
      const split = messageCharsSplit(message);
      let estReasoning = 0;
      if (shape.reasoning === 0 && shape.output > 0 && split.reasoning > 0 && split.total > 0) {
        estReasoning = Math.min(shape.output, Math.round(shape.output * (split.reasoning / split.total)));
      }
      histEstReasoning += estReasoning;
      const step = stepFromMessage(message, estReasoning);
      if (step) {
        const engine = collector.engineFigures.get(step.id);
        if (engine && step.tokens > 0) {
          step.tps = Math.round(engine * 10) / 10;
          step.ms = Math.round(step.tokens * 1000 / engine);
        } else if (step.tps && !step.aborted)
          learnFromMessage(collector, step, message);
        steps.push(step);
      }
      if (split.total > 0) {
        calibChars += split.total;
        calibTokens += shape.output + shape.reasoning;
        if (shape.reasoning > 0)
          hasReportedReasoning = true;
      }
    }
    collector.knownSteps = Math.max(collector.knownSteps, totals.steps);
    if (!stepsOnly) {
      const cumulative = collector.totalsFrom === "usage";
      collector.totals = raisedTotals(collector.totals, totals, totals.cost, totals.steps);
      if (!cumulative)
        collector.totalsFrom = "history";
    }
    const seen = new Set(steps.map((step) => step.id));
    let unseenEst = 0;
    for (const step of collector.steps) {
      if (step.id && !seen.has(step.id)) {
        steps.push(step);
        unseenEst += step.estReasoning ?? 0;
      }
    }
    steps.sort((a, b) => a.at - b.at);
    collector.steps = steps.slice(-MAX_STEPS);
    collector.model = collector.stream?.model ?? steps.at(-1)?.model ?? collector.model;
    collector.provider = collector.stream?.provider ?? steps.at(-1)?.provider ?? collector.provider;
    collector.stepsSeq += 1;
    collector.lastStep = collector.steps.at(-1) ?? null;
    collector.lastTtftMs = [...collector.steps].reverse().find((step) => step.ttftMs > 0)?.ttftMs ?? null;
    collector.estimatedReasoning = Math.max(collector.estimatedReasoning, histEstReasoning + unseenEst);
    if (calibTokens > 0 && calibChars > 0)
      calibrate(collector, calibChars, calibTokens, hasReportedReasoning);
    collector.historyPartial = !complete;
    collector.historyCut = cutByDeadline;
    collector.historyAt = Date.now();
    collector.error = null;
    return complete;
  })().catch((error) => {
    collector.error = error?.message ?? String(error);
    collector.historyPartial = true;
    collector.historyCut = false;
    return false;
  }).finally(() => {
    collector.loading = null;
  });
  collector.loading = run;
  return run;
}
function learnFromMessage(collector, step, message) {
  const shown = { thought: { chars: 0, ms: 0 }, text: { chars: 0, ms: 0 } };
  for (const part of Array.isArray(message.content) ? message.content : []) {
    const kind = part?.type === "reasoning" ? "thought" : part?.type === "text" ? "text" : null;
    const { created, completed } = part?.time ?? {};
    if (!kind || typeof part.text !== "string" || !(completed > created))
      continue;
    shown[kind].chars += part.text.length;
    shown[kind].ms += completed - created;
  }
  learnPace(collector, step, shown);
}
function messageCharsSplit(message) {
  let total = 0;
  let reasoning = 0;
  if (!Array.isArray(message?.content))
    return { total, reasoning };
  for (const part of message.content) {
    if (part?.type === "reasoning") {
      const len = typeof part.text === "string" ? part.text.length : typeof part.content === "string" ? part.content.length : 0;
      reasoning += len;
      total += len;
    } else if (typeof part?.text === "string")
      total += part.text.length;
    else if (typeof part?.content === "string")
      total += part.content.length;
    else if (part?.state?.input !== undefined)
      total += JSON.stringify(part.state.input).length;
  }
  return { total, reasoning };
}
function applyEvent(collector, event) {
  const type = event?.type;
  if (!wantsEvent(type))
    return;
  const data = event.data ?? {};
  if (data.sessionID && data.sessionID !== collector.id)
    return;
  if (!data.sessionID && type === "form.created" && data.form?.sessionID !== collector.id)
    return;
  const at = typeof event.created === "number" ? event.created : Date.now();
  const stream = collector.stream;
  if (stream?.messageID && data.assistantMessageID && stream.messageID !== data.assistantMessageID && (type.startsWith("session.text.") || type.startsWith("session.reasoning.") || type.startsWith("session.tool.") || type === "session.step.first-token" || type === "session.step.streamed" || type === "session.step.ended" || type === "session.step.failed"))
    return;
  if (stream) {
    if (type === "session.reasoning.started" || type === "session.reasoning.delta")
      stream.thinkingSince ??= at;
    else if (type === "session.reasoning.ended" || type.startsWith("session.text.") || type.startsWith("session.tool.") || type === "session.step.streamed")
      stream.thinkingSince = null;
    notePart(stream, type, data, at);
  }
  switch (type) {
    case "session.execution.started":
      collector.chars.length = 0;
      collector.turnActive = true;
      collector.status = "streaming";
      collector.error = null;
      collector.turnStartedAt = typeof data.started === "number" ? data.started : at;
      return;
    case "session.tool.input.started":
      rememberToolName(collector, data);
      noteFirstOutput(collector, type, at);
      addChars(collector, type, data, at);
      return;
    case "session.tool.called":
      if (stream && !collector.pendingTools)
        stream.toolSince = at;
      collector.pendingTools += 1;
      collector.status = "tool";
      if (collector.stream)
        collector.stream.hadTool = true;
      startTool(collector, data, at);
      return;
    case "session.compaction.started":
      collector.compacting = { since: at };
      return;
    case "session.compaction.ended":
    case "session.compaction.failed":
      collector.compacting = null;
      return;
    case "session.tool.success":
    case "session.tool.failed":
      collector.pendingTools = Math.max(0, collector.pendingTools - 1);
      finishTool(collector, data);
      if (stream?.toolSince && !collector.pendingTools) {
        stream.toolMs += Math.max(0, at - stream.toolSince);
        stream.toolSince = null;
      }
      if (stream?.silentSince)
        stream.silentSince = at;
      if (collector.pendingTools === 0 && collector.status === "tool") {
        collector.status = collector.stream || collector.turnActive ? "streaming" : "idle";
      }
      return;
    case "session.execution.succeeded":
    case "session.execution.interrupted":
      collector.turnActive = false;
      collector.status = "idle";
      collector.stream = null;
      clearTools(collector);
      collector.compacting = null;
      return;
    case "session.execution.failed":
      collector.turnActive = false;
      collector.status = "failed";
      collector.stream = null;
      clearTools(collector);
      collector.compacting = null;
      return;
    case "permission.asked":
      collector.status = "waiting-permission";
      return;
    case "permission.replied":
      if (collector.status === "waiting-permission")
        collector.status = collector.turnActive ? "streaming" : "idle";
      return;
    case "form.created":
      collector.status = "waiting-question";
      return;
    case "form.replied":
    case "form.cancelled":
      if (collector.status === "waiting-question")
        collector.status = collector.turnActive ? "streaming" : "idle";
      return;
    case "session.step.started":
      clearTools(collector);
      collector.chars.length = 0;
      if (typeof data.model?.id === "string")
        collector.model = data.model.id;
      if (typeof data.model?.providerID === "string")
        collector.provider = data.model.providerID;
      collector.stream = {
        started: typeof data.started === "number" ? data.started : at,
        startedAt: at,
        streamedAt: null,
        model: collector.model,
        provider: collector.provider,
        messageID: data.assistantMessageID ?? null,
        chars: 0,
        firstOutputAt: null,
        toolChars: new Map,
        toolCharsRaw: 0,
        reasoningChars: 0,
        hadTool: false,
        toolMs: 0,
        deltaParts: new Set,
        openParts: new Set,
        shown: { thought: { chars: 0, ms: 0, from: null }, text: { chars: 0, ms: 0, from: null } }
      };
      collector.ttftMs = null;
      collector.status = "streaming";
      return;
    case "session.step.first-token":
      if (!stream)
        return;
      stream.firstTokenAt ??= at;
      if (stream.openParts.size === 0)
        stream.silentSince ??= at;
      noteFirstOutput(collector, type, at);
      return;
    case "session.step.streamed":
      if (stream)
        stream.streamedAt ??= at;
      return;
    case "session.step.ended":
    case "session.step.failed": {
      const tokens = data.tokens ? sameShape(data.tokens) : null;
      if (tokens) {
        const output = tokens.output + tokens.reasoning;
        let estReasoning = 0;
        if (tokens.reasoning === 0 && tokens.output > 0 && stream?.reasoningChars > 0) {
          if (stream.hadTool && stream.toolCharsRaw === 0) {
            estReasoning = Math.min(tokens.output, Math.round(stream.reasoningChars * collector.charsPerToken));
          } else if (stream.chars > 0) {
            estReasoning = Math.min(tokens.output, Math.round(tokens.output * (stream.reasoningChars / stream.chars)));
          } else {
            estReasoning = Math.min(tokens.output, Math.round(stream.reasoningChars * collector.charsPerToken));
          }
        }
        const startedAt = stream?.started ?? stream?.firstOutputAt ?? at;
        const endAt = stream?.streamedAt ?? at;
        const tools = stream && !stream.streamedAt ? stream.toolMs + (stream.toolSince ? Math.max(0, at - stream.toolSince) : 0) : 0;
        const first = stream?.firstTokenAt ?? (stream?.streamedAt ? stream.firstOutputAt : null);
        const ms = Math.max(0, generationMs(startedAt, first, endAt) - tools);
        const model = stream?.model ?? collector.model;
        const provider = stream?.provider ?? collector.provider;
        const engineTps = output > 0 ? collector.engineFigures.get(data.assistantMessageID) ?? null : null;
        const rate = engineTps ?? tokenWindowRate(output, ms, isLocalStep(provider, model));
        const span = engineTps ? Math.round(output / engineTps * 1000) : ms;
        const step = {
          id: data.assistantMessageID ?? stream?.messageID ?? null,
          at: endAt,
          model,
          provider,
          tokens: output,
          total: tokens.input + output,
          cost: typeof data.cost === "number" ? data.cost : 0,
          cacheRead: tokens.cacheRead,
          cacheWrite: tokens.cacheWrite,
          ms: span,
          tps: rate === null ? null : Math.round(rate * 10) / 10,
          ttftMs: stream?.firstOutputAt && stream?.started ? Math.max(0, stream.firstOutputAt - stream.started) : null,
          aborted: type === "session.step.failed" || Boolean(data.error),
          measured: true,
          estReasoning
        };
        const known = step.id && collector.steps.some((item) => item.id === step.id);
        if (!known) {
          pushStep(collector, step);
          if (collector.totalsFrom !== "usage") {
            collector.totals = {
              input: collector.totals.input + tokens.input,
              output: collector.totals.output + tokens.output,
              reasoning: collector.totals.reasoning + tokens.reasoning,
              cacheRead: collector.totals.cacheRead + tokens.cacheRead,
              cacheWrite: collector.totals.cacheWrite + tokens.cacheWrite,
              cost: collector.totals.cost + (typeof data.cost === "number" ? data.cost : 0),
              steps: collector.totals.steps + 1
            };
            collector.totalsFrom = "events";
          } else {
            collector.totals = { ...collector.totals, steps: collector.totals.steps + 1 };
          }
          collector.estimatedReasoning += estReasoning;
        }
        if (stream && !engineTps && !step.aborted) {
          for (const part of Object.values(stream.shown))
            if (part.from)
              part.ms += Math.max(0, endAt - part.from);
          learnPace(collector, step, stream.shown);
        }
        if (stream?.chars > 0 && !(stream.hadTool && stream.toolCharsRaw === 0)) {
          calibrate(collector, stream.chars, output, tokens.reasoning > 0);
        }
        collector.lastStep = step;
        if (step.ttftMs > 0)
          collector.lastTtftMs = step.ttftMs;
      }
      collector.stream = null;
      collector.status = collector.pendingTools > 0 ? "tool" : "idle";
      return;
    }
    case "session.usage.updated":
    case "session.usage.recorded": {
      if (!data.tokens)
        return;
      collector.totals = raisedTotals(collector.totals, sameShape(data.tokens), data.cost, collector.steps.length);
      collector.totalsFrom = "usage";
      return;
    }
    default:
      noteFirstOutput(collector, type, at);
      addChars(collector, type, data, at);
  }
}
function memberRate(collector, now) {
  if (collector.status !== "streaming")
    return 0;
  const { stream } = collector;
  if (stream?.streamedAt)
    return 0;
  if (stream?.engineRate > 0)
    return stream.engineRate;
  if (silentFor(stream, now))
    return 0;
  const pace = stream && !isLocalStep(stream.provider, stream.model) ? collector.pace.get(routeKey(stream)) : null;
  if (!pace)
    return charsInWindow(collector, now) / (LIVE_WINDOW_MS / 1000) * collector.charsPerToken;
  const span = Math.min(PACE_WINDOW_MS, Math.max(1000, now - (stream.shownSince ?? stream.started)));
  const flow = tokensInWindow(collector, now, pace) / span * 1000;
  return flow > 0 ? pace.tps * Math.min(1 + PACE_SWAY, Math.max(1 - PACE_SWAY, flow / pace.tps)) : 0;
}
function addWideBucket(collector, now, value) {
  const t = now - now % WIDE_BUCKET_MS;
  const last = collector.seriesWide[collector.seriesWide.length - 1];
  if (last && last.t > t)
    return;
  if (last && last.t === t) {
    last.sum += value;
    last.n += 1;
    return;
  }
  collector.seriesWide.push({ t, sum: value, n: 1 });
  if (collector.seriesWide.length > WIDE_POINTS) {
    collector.seriesWide.splice(0, collector.seriesWide.length - WIDE_POINTS);
  }
}
function addLongBucket(collector, now, value) {
  const t = now - now % LONG_BUCKET_MS;
  const last = collector.seriesLong[collector.seriesLong.length - 1];
  if (last && last.t > t)
    return;
  if (last && last.t === t) {
    last.sum += value;
    last.n += 1;
    return;
  }
  collector.seriesLong.push({ t, sum: value, n: 1 });
  if (collector.seriesLong.length > LONG_POINTS) {
    collector.seriesLong.splice(0, collector.seriesLong.length - LONG_POINTS);
  }
}
function sample(collector, now, tree, force) {
  const streaming = tree.some((member) => member.status === "streaming");
  const rate = streaming ? tree.reduce((sum, member) => sum + memberRate(member, now), 0) : 0;
  const last = collector.series[collector.series.length - 1];
  if (!last || now - last.t >= SERIES_INTERVAL_MS || force && now > last.t) {
    const value = Math.round(rate * 10) / 10;
    collector.estimated = !streaming || tree.some((member) => member.status === "streaming" && !member.stream?.engineRate);
    collector.series.push({ t: now, v: value });
    if (collector.series.length > SERIES_POINTS)
      collector.series.splice(0, collector.series.length - SERIES_POINTS);
    addLongBucket(collector, now, value);
    addWideBucket(collector, now, value);
  }
  return rate;
}
function tick(collector, now = Date.now(), tree = [collector]) {
  return sample(collector, now, tree, false);
}
function tickFinal(collector, now = Date.now(), tree = [collector]) {
  return sample(collector, now, tree, true);
}
function treeStatus(collector, tree) {
  const streaming = tree.some((member) => member.status === "streaming");
  if (streaming && collector.status !== "streaming")
    return { status: "streaming", subagent: true };
  if (collector.status !== "idle")
    return { status: collector.status, subagent: false };
  const waiting = tree.find((member) => member.status === "waiting-permission" || member.status === "waiting-question");
  if (waiting)
    return { status: waiting.status, subagent: true };
  if (tree.some((member) => member.status === "tool"))
    return { status: "tool", subagent: true };
  return { status: collector.status, subagent: false };
}
function modelRates(steps, model, provider = null) {
  if (!model)
    return null;
  const rows = [];
  for (const step of steps) {
    if (step.model !== model || !(step.cost > 0))
      continue;
    if (provider && step.provider && step.provider !== provider)
      continue;
    const input = step.total - step.tokens;
    if (!(input >= 0) || !(step.cacheRead >= 0))
      continue;
    rows.push([input, step.tokens, step.cacheRead, step.cost * 1e6]);
  }
  if (rows.length < 8 || !rows.some((row) => row[2] > 0))
    return null;
  const n = 3;
  const scale = Array.from({ length: n }, (_, column) => Math.sqrt(rows.reduce((sum, row) => sum + row[column] * row[column], 0) / rows.length));
  if (scale.some((value) => !(value > 0)))
    return null;
  const a = Array.from({ length: n }, () => Array(n).fill(0));
  const b = Array(n).fill(0);
  for (const row of rows) {
    for (let i = 0;i < n; i += 1) {
      const left = row[i] / scale[i];
      b[i] += left * row[3];
      for (let j = 0;j < n; j += 1)
        a[i][j] += left * (row[j] / scale[j]);
    }
  }
  const maxPivot = Math.max(...a.map((row, i) => Math.abs(row[i])));
  for (let column = 0;column < n; column += 1) {
    let pivot = column;
    for (let row = column + 1;row < n; row += 1) {
      if (Math.abs(a[row][column]) > Math.abs(a[pivot][column]))
        pivot = row;
    }
    if (Math.abs(a[pivot][column]) < maxPivot * 0.0000000001)
      return null;
    [a[column], a[pivot]] = [a[pivot], a[column]];
    [b[column], b[pivot]] = [b[pivot], b[column]];
    for (let row = 0;row < n; row += 1) {
      if (row === column)
        continue;
      const factor = a[row][column] / a[column][column];
      for (let k = column;k < n; k += 1)
        a[row][k] -= factor * a[column][k];
      b[row] -= factor * b[column];
    }
  }
  const x = b.map((value, i) => value / a[i][i] / scale[i]);
  if (x.some((value) => !Number.isFinite(value) || value < -0.000001))
    return null;
  let error = 0;
  let scaleY = 0;
  for (const row of rows) {
    const predicted = row[0] * x[0] + row[1] * x[1] + row[2] * x[2];
    error += (row[3] - predicted) ** 2;
    scaleY += row[3] ** 2;
  }
  if (scaleY <= 0)
    return null;
  const relative = Math.sqrt(error / rows.length) / Math.sqrt(scaleY / rows.length);
  if (relative > 0.0001)
    return null;
  const round = (value) => Math.round(value * 1e6) / 1e6;
  return { model, input: round(x[0]), output: round(x[1]), cacheRead: round(x[2]) };
}
function snapshot(collector, now = Date.now(), tree = [collector], priceBook = null, overrides = null, chatModel = "") {
  const members = tree.length ? tree : [collector];
  const totals = emptyTotals();
  for (const member of members) {
    totals.input += member.totals.input;
    if (member.totals.reasoning > 0) {
      totals.output += member.totals.output;
      totals.reasoning += member.totals.reasoning;
    } else {
      const est = Math.min(member.totals.output, member.estimatedReasoning ?? 0);
      const liveEst = member.stream?.reasoningChars > 0 ? Math.round(member.stream.reasoningChars * member.charsPerToken) : 0;
      totals.output += Math.max(0, member.totals.output - est);
      totals.reasoning += est + liveEst;
    }
    totals.cacheRead += member.totals.cacheRead;
    totals.cacheWrite += member.totals.cacheWrite;
    totals.cost += member.totals.cost;
    totals.steps += member.totals.steps;
  }
  const stepsKey = members.map((member) => `${member.id}:${member.seqEpoch ?? 0}:${member.stepsSeq}:${member.steps.length}`).join("|");
  let derived = collector.derived;
  if (derived?.key !== stepsKey) {
    const steps = [];
    const subOwner = new Map;
    for (const member of members) {
      for (const step of member.steps) {
        steps.push(step);
        if (member !== collector)
          subOwner.set(step, member.id);
      }
    }
    steps.sort((a, b) => a.at - b.at);
    const shownSteps = steps.slice(-MAX_STEPS);
    const mainSteps = steps.filter((step) => !subOwner.has(step));
    const rates = ratesOf(steps);
    const mainRates = mainSteps.length < steps.length ? ratesOf(mainSteps) : null;
    derived = {
      key: stepsKey,
      steps,
      subOwner,
      shownSteps,
      rates,
      mainRates,
      wire: shownSteps.map((step) => ({
        ...step.id ? { id: step.id } : {},
        tokens: step.tokens,
        in: Math.max(0, (step.total ?? step.tokens) - step.tokens),
        ms: step.ms,
        tps: step.tps,
        aborted: step.aborted,
        at: step.at,
        cost: Math.round((step.cost ?? 0) * 1e6) / 1e6,
        ...subOwner.has(step) ? { sub: subOwner.get(step) } : {}
      })),
      ratesByModel: new Map
    };
    collector.derived = derived;
  }
  const { steps, subOwner, shownSteps, rates, mainRates, wire } = derived;
  let mainWire = null;
  if (mainRates && mainRates.peak > 0) {
    const round10 = (value) => Math.round(value * 10) / 10;
    const mainAvgWire = round10(mainRates.avg);
    const mainPeakWire = round10(mainRates.peak);
    const avgDiffers = Math.round(mainAvgWire) !== Math.round(round10(rates.avg));
    const peakDiffers = Math.round(mainPeakWire) !== Math.round(round10(rates.peak));
    if (avgDiffers || peakDiffers) {
      mainWire = {
        ...avgDiffers ? { avg: mainAvgWire } : {},
        ...peakDiffers ? { peak: mainPeakWire } : {},
        ...peakDiffers && mainRates.peakAt ? { peakAt: mainRates.peakAt } : {}
      };
    }
  }
  const prompt = totals.input + totals.cacheRead + totals.cacheWrite;
  const generated = totals.output + totals.reasoning;
  const consumed = prompt + generated;
  const totalCost = Math.round(totals.cost * 1e6) / 1e6;
  const stepsKnown = members.reduce((sum, member) => sum + Math.max(member.totals.steps, member.steps.length, member.knownSteps), 0);
  let lastTurnCost = 0;
  let turnTokens = 0;
  let turnSteps = 0;
  let turnPeak = null;
  let turnConsumed = 0;
  if (collector.turnStartedAt) {
    for (const step of steps) {
      if (step.at >= collector.turnStartedAt) {
        lastTurnCost += step.cost ?? 0;
        turnTokens += step.tokens ?? 0;
        turnConsumed += (step.total ?? 0) + (step.cacheRead ?? 0) + (step.cacheWrite ?? 0);
        turnSteps += 1;
        if (!step.aborted && step.tps > (turnPeak?.tps ?? 0))
          turnPeak = step;
      }
    }
  }
  lastTurnCost = Math.round(lastTurnCost * 1e6) / 1e6;
  const live = collector.series[collector.series.length - 1]?.v ?? 0;
  const streamer = members.find((member) => member.status === "streaming" && member.ttftMs != null);
  let lastStepRaw = null;
  let lastStepOwner = null;
  for (const member of members) {
    if (member.lastStep && (!lastStepRaw || member.lastStep.at > lastStepRaw.at)) {
      lastStepRaw = member.lastStep;
      lastStepOwner = member;
    }
  }
  const model = collector.model ?? lastStepRaw?.model ?? null;
  const modelKey = `${collector.provider ?? ""}|${model ?? ""}`;
  let modelCostRates;
  if (derived.ratesByModel.has(modelKey)) {
    modelCostRates = derived.ratesByModel.get(modelKey);
  } else {
    modelCostRates = modelRates(steps, model, collector.provider ?? null);
    derived.ratesByModel.set(modelKey, modelCostRates);
  }
  const tariff = timeTariff(collector.provider, model);
  const tiers = tariff ? tariffTiers(tariff, priceBook ? null : modelCostRates) : null;
  const pricedSteps = steps.filter((step) => step.model === model && step.cost > 0);
  const ratesNote = modelCostRates ? null : pricedSteps.length < 8 ? "fewSteps" : pricedSteps.some((step) => step.cacheRead > 0) ? "nonLinear" : "noCache";
  let api = null;
  let ratesCard = null;
  if (priceBook) {
    if (!derived.api || derived.apiBook !== priceBook) {
      derived.api = computeApiValue(priceBook, steps);
      derived.apiBook = priceBook;
    }
    api = derived.api;
    const lastOfModel = [...steps].reverse().find((item) => item.model === model) ?? null;
    const promptTokens = lastOfModel ? Math.max(0, (lastOfModel.total ?? 0) - (lastOfModel.tokens ?? 0)) + (lastOfModel.cacheRead ?? 0) + (lastOfModel.cacheWrite ?? 0) : 0;
    ratesCard = resolvePrice(priceBook, {
      at: now,
      model,
      promptTokens,
      provider: lastOfModel?.provider ?? collector.provider ?? null
    });
  }
  const turnPrice = api && collector.turnStartedAt ? api.turnTotals(collector.turnStartedAt) : null;
  const round6 = (value) => typeof value === "number" && Number.isFinite(value) ? Math.round(value * 1e6) / 1e6 : null;
  const tariffWire = tariff ? {
    provider: collector.provider,
    model,
    peak: isPeakAt(now, tariff.schedule),
    multiplier: tariff.peakMultiplier,
    window: tariff.schedule.label,
    holidayYear: tariff.schedule.holidayYear ?? null,
    holidayStale: tariff.schedule.holidayYear ? new Date(now).getUTCFullYear() > tariff.schedule.holidayYear : false,
    source: tiers.source,
    tiers: { offPeak: tiers.offPeak, peak: tiers.peak }
  } : null;
  const status = treeStatus(collector, members);
  const activeStream = status.subagent ? streamer?.stream : collector.stream;
  const slash = chatModel.indexOf("/");
  const provider = activeStream?.provider ?? (slash > 0 ? chatModel.slice(0, slash) : collector.provider);
  const routeModel = activeStream?.model ?? (chatModel.slice(slash + 1) || collector.model);
  const cloud = !isLocalStep(provider, routeModel) && !activeStream?.engineRate;
  const comparing = cloud && !status.subagent && !activeStream?.firstOutputAt && (status.status === "streaming" || collector.turnActive && status.status === "idle");
  const startKey = `${provider}/${routeModel}`;
  if (comparing && derived.startKey !== startKey) {
    derived.startKey = startKey;
    derived.start = usualStart(collector.steps, provider, routeModel);
  }
  const active = [];
  for (const member of members) {
    if (member === collector)
      continue;
    const rank = SUBAGENT_RANK[member.status];
    if (rank === undefined)
      continue;
    active.push({
      rank,
      item: {
        id: member.id,
        title: member.title ?? null,
        status: member.status,
        tps: Math.round(memberRate(member, now) * 10) / 10,
        generated: member.totals.output + member.totals.reasoning
      }
    });
  }
  active.sort((a, b) => a.rank - b.rank || b.item.tps - a.item.tps);
  const roster = [];
  for (const member of members) {
    if (member === collector)
      continue;
    let lastAt = null;
    for (const step of member.steps) {
      if (typeof step.at === "number" && (lastAt === null || step.at > lastAt))
        lastAt = step.at;
    }
    const touched = Math.max(lastAt ?? 0, member.recordUpdatedAt ?? 0);
    if (touched > 0 && now - touched > ROSTER_TTL_MS)
      continue;
    const memberRates = ratesOf(member.steps);
    roster.push({
      id: member.id,
      title: member.title ?? null,
      status: member.status,
      tps: Math.round(memberRate(member, now) * 10) / 10,
      cost: round6(member.totals.cost),
      consumed: member.totals.input + member.totals.output + member.totals.reasoning + member.totals.cacheRead + member.totals.cacheWrite,
      avgTps: Math.round(memberRates.avg * 10) / 10,
      peakTps: Math.round(memberRates.peak * 10) / 10,
      lastAt,
      steps: Math.max(member.totals.steps, member.steps.length, member.knownSteps ?? 0)
    });
  }
  roster.sort((a, b) => {
    if (a.lastAt !== b.lastAt) {
      if (a.lastAt === null)
        return 1;
      if (b.lastAt === null)
        return -1;
      return b.lastAt - a.lastAt;
    }
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });
  const subagents = {
    count: members.length - 1,
    running: active.length,
    loading: members.filter((member) => member !== collector && member.historyAt === 0).length,
    partial: members.filter((member) => member !== collector && member.historyPartial).length,
    streaming: members.filter((member) => member !== collector && member.status === "streaming").length,
    tool: members.filter((member) => member !== collector && member.status === "tool").length,
    active: active.slice(0, 8).map((entry) => entry.item),
    members: roster.slice(0, ROSTER_CAP)
  };
  const series = collector.series.slice(-SERIES_POINTS);
  const seriesT0 = series.length ? series[0].t : now;
  const longSeries = collector.seriesLong.length >= LONG_MIN_POINTS ? collector.seriesLong : null;
  const wideSeries = collector.seriesWide.length >= LONG_MIN_POINTS ? collector.seriesWide : null;
  return {
    ok: true,
    session: collector.id,
    status: status.status,
    doing: doingOf(collector, now),
    error: collector.error,
    historyPartial: Boolean(collector.historyPartial),
    totals: {
      input: totals.input,
      output: totals.output,
      reasoning: totals.reasoning,
      cacheRead: totals.cacheRead,
      cacheWrite: totals.cacheWrite,
      cost: totalCost,
      steps: totals.steps,
      prompt,
      generated,
      consumed,
      cacheHitRate: prompt > 0 ? totals.cacheRead / prompt : 0,
      source: collector.totalsFrom
    },
    cost: priceBook ? {
      mode: "api",
      total: round6(api.total),
      lastTurn: turnPrice?.priced ? round6(turnPrice.api) : null,
      turnLowerBound: turnPrice?.lowerBound ?? false,
      perMillion: round6(api.perMillion),
      billed: {
        lastTurn: turnPrice ? round6(turnPrice.billed) : null,
        perMillion: consumed > 0 ? round6(totalCost * 1e6 / consumed) : null,
        total: totalCost
      },
      rates: ratesCard ? {
        provider: ratesCard.provider,
        model: ratesCard.model,
        name: ratesCard.name,
        input: ratesCard.rates.input,
        output: ratesCard.rates.output,
        cacheRead: ratesCard.rates.cacheRead,
        cacheWrite: ratesCard.rates.cacheWrite,
        source: ratesCard.source,
        match: ratesCard.match,
        checkedAt: ratesCard.checkedAt,
        tier: ratesCard.tier,
        timeTier: ratesCard.timeTier
      } : null,
      customRates: ratesCard ? overrides?.[`${ratesCard.provider}/${ratesCard.model}`] ?? null : null,
      ratesNote,
      priceNote: api.priceNote,
      drift: api.drift,
      coverage: consumed > 0 ? Math.min(1, round6(api.pricedTokens / consumed)) : api.coverage,
      lowerBound: api.lowerBound || consumed > api.totalTokens,
      ...api.unpriced.length ? {
        unpriced: api.unpriced.map((entry) => ({
          consumed: entry.consumed,
          model: entry.model ?? null,
          provider: entry.provider ?? null
        }))
      } : {},
      ...api.models.length > 1 ? {
        models: api.models.map((entry) => ({
          apiValue: round6(entry.apiValue),
          billed: round6(entry.billed),
          consumed: entry.consumed,
          coverage: Math.round(entry.coverage * 1e6) / 1e6,
          drift: entry.drift,
          match: entry.match,
          model: entry.model,
          name: entry.name,
          provider: entry.provider,
          rates: entry.rates,
          source: entry.source,
          steps: entry.steps,
          tier: entry.tier,
          timeTier: entry.timeTier,
          tokens: entry.tokens
        }))
      } : {},
      tariff: tariffWire
    } : {
      mode: "billed",
      total: totalCost,
      lastTurn: collector.turnStartedAt ? lastTurnCost : null,
      perMillion: consumed > 0 ? Math.round(totalCost / consumed * 1e6 * 1e4) / 1e4 : null,
      billed: {
        lastTurn: collector.turnStartedAt ? lastTurnCost : null,
        perMillion: consumed > 0 ? Math.round(totalCost / consumed * 1e6 * 1e4) / 1e4 : null,
        total: totalCost
      },
      rates: modelCostRates,
      ratesNote,
      priceNote: null,
      drift: null,
      coverage: 1,
      lowerBound: false,
      tariff: tariffWire
    },
    turn: {
      active: Boolean(collector.turnActive),
      startedAt: collector.turnStartedAt || null,
      tokens: turnTokens,
      consumed: turnConsumed,
      steps: turnSteps,
      peakStep: turnPeak ? {
        at: turnPeak.at,
        tps: turnPeak.tps,
        tokens: turnPeak.tokens,
        ms: turnPeak.ms,
        ...subOwner.has(turnPeak) ? { sub: subOwner.get(turnPeak) } : {}
      } : null
    },
    live: {
      tps: live,
      thinkingSince: cloud && status.status === "streaming" ? activeStream?.thinkingSince ?? null : null,
      writing: Boolean(activeStream?.firstOutputAt && !activeStream.thinkingSince && status.status === "streaming"),
      silentSince: status.status === "streaming" && !(live > 0) ? silentFor(activeStream, now) : null,
      ...comparing && derived.start ? { start: derived.start } : {},
      charsPerSecond: Math.round(members.reduce((sum, member) => sum + (member.status === "streaming" ? charsInWindow(member, now) : 0), 0) / (LIVE_WINDOW_MS / 1000)),
      charsPerToken: Math.round(collector.charsPerToken * 1000) / 1000,
      ttftMs: streamer?.ttftMs ?? collector.ttftMs ?? collector.lastTtftMs ?? lastStepRaw?.ttftMs ?? null,
      lastStep: lastStepRaw ? { ...lastStepRaw, sub: lastStepOwner && lastStepOwner !== collector ? lastStepOwner.id : undefined } : null,
      subagent: status.subagent,
      estimated: collector.estimated ?? true
    },
    subagents,
    series: {
      t0: seriesT0,
      step: SERIES_INTERVAL_MS,
      d: series.map((point) => point.t - seriesT0),
      v: series.map((point) => point.v)
    },
    ...longSeries ? {
      seriesLong: {
        t0: longSeries[0].t,
        step: LONG_BUCKET_MS,
        d: longSeries.map((bucket) => bucket.t - longSeries[0].t),
        v: longSeries.map((bucket) => Math.round(bucket.sum / bucket.n * 10) / 10)
      }
    } : {},
    ...wideSeries ? {
      seriesWide: {
        t0: wideSeries[0].t,
        step: WIDE_BUCKET_MS,
        d: wideSeries.map((bucket) => bucket.t - wideSeries[0].t),
        v: wideSeries.map((bucket) => Math.round(bucket.sum / bucket.n * 10) / 10)
      }
    } : {},
    stepsSeq: members.reduce((sum, member) => sum + (member.seqEpoch ?? 0) + member.stepsSeq, 0),
    steps: wire,
    stepsFrom: shownSteps[0]?.at ?? null,
    stepsKnown,
    rates: {
      avg: Math.round(rates.avg * 10) / 10,
      peak: Math.round(rates.peak * 10) / 10,
      top: usualTop(derived, startKey, provider ?? null, routeModel),
      ...rates.peakAt ? { peakAt: rates.peakAt } : {},
      ...mainWire ? { main: mainWire } : {}
    },
    generatedAt: now
  };
}

// service/src/overrides.js
import { readFileSync } from "node:fs";
import path2 from "node:path";
var RATES = ["cacheRead", "cacheWrite", "input", "output"];
function loadPriceOverrides({ dataDir, log = () => {} } = {}) {
  if (!dataDir)
    return {};
  const file = path2.join(dataDir, "price-overrides.json");
  let text;
  try {
    text = readFileSync(file, "utf8");
  } catch (error) {
    if (error?.code !== "ENOENT")
      log(`token-meter: could not read ${file}: ${error?.message ?? error}`);
    return {};
  }
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (error) {
    log(`token-meter: ${file} is not JSON: ${error.message}`);
    return {};
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    log(`token-meter: ${file} must be an object of "provider/model" to rates`);
    return {};
  }
  const overrides = {};
  for (const [key, value] of Object.entries(parsed)) {
    if (!/^[\w.-]+\/.+$/.test(key)) {
      log(`token-meter: override "${key}" is not "provider/model"; ignored`);
      continue;
    }
    const bad = RATES.filter((name) => !Number.isFinite(value?.[name]) || value[name] < 0);
    if (bad.length) {
      log(`token-meter: override "${key}" needs finite non-negative ${bad.join(", ")}; ignored`);
      continue;
    }
    overrides[key] = {
      cacheRead: value.cacheRead,
      cacheWrite: value.cacheWrite,
      input: value.input,
      output: value.output
    };
  }
  const count = Object.keys(overrides).length;
  if (count)
    log(`token-meter: ${count} price override${count === 1 ? "" : "s"} from ${file}`);
  return overrides;
}

// service/src/recordings.js
import { readFileSync as readFileSync2, readdirSync, statSync, unlinkSync } from "node:fs";
import { chmod, mkdir, rename, unlink, writeFile } from "node:fs/promises";
import path3 from "node:path";
var VERSION = 1;
var FILE_NAME = "graphs.json";
var MAX_FILE_BYTES2 = 16 * 1024 * 1024;
var WINDOW_MS = 60 * 60000;
var MAX_SESSIONS = 200;
var CAPS = { series: 240, seriesLong: 300, seriesWide: 360 };
var SESSION_ID = /^ses[\w-]{1,120}$/;
var isTime = (value) => typeof value === "number" && Number.isFinite(value) && value > 0;
function clampMaxSessions(value) {
  if (typeof value !== "number" || !Number.isFinite(value))
    return MAX_SESSIONS;
  return Math.min(MAX_SESSIONS, Math.max(1, Math.trunc(value)));
}
function copySeries(points) {
  return points.map((point) => ({ t: point.t, v: point.v }));
}
function copyBuckets(points) {
  return points.map((point) => ({ t: point.t, sum: point.sum, n: point.n }));
}
function copyRecord(record) {
  return {
    id: record.id,
    startedAt: record.startedAt,
    endedAt: record.endedAt,
    updatedAt: record.updatedAt,
    series: copySeries(record.series),
    seriesLong: copyBuckets(record.seriesLong),
    seriesWide: copyBuckets(record.seriesWide)
  };
}
function normalizeSeries(input, kind, cap, windowEnd) {
  if (!Array.isArray(input))
    return { points: [], invalid: 0 };
  const byTime = new Map;
  let invalid = 0;
  for (const point of input) {
    if (!point || typeof point !== "object" || Array.isArray(point)) {
      invalid += 1;
      continue;
    }
    const t = point.t;
    if (!isTime(t)) {
      invalid += 1;
      continue;
    }
    if (windowEnd !== null && (t < windowEnd - WINDOW_MS || t > windowEnd))
      continue;
    if (kind === "v") {
      const v = point.v;
      if (typeof v !== "number" || !Number.isFinite(v) || v < 0) {
        invalid += 1;
        continue;
      }
      byTime.set(t, { t, v });
    } else {
      const sum = point.sum;
      const n = point.n;
      if (typeof sum !== "number" || !Number.isFinite(sum) || sum < 0 || !Number.isInteger(n) || n <= 0) {
        invalid += 1;
        continue;
      }
      byTime.set(t, { t, sum, n });
    }
  }
  const points = [...byTime.values()].sort((a, b) => a.t - b.t);
  return { points: points.slice(Math.max(0, points.length - cap)), invalid };
}
function createRecordingStore({ dataDir = null, log = () => {}, maxSessions = MAX_SESSIONS } = {}) {
  const dir = typeof dataDir === "string" && dataDir.length > 0 ? dataDir : null;
  const report = typeof log === "function" ? log : () => {};
  const limit = clampMaxSessions(maxSessions);
  const records = new Map;
  const file = dir ? path3.join(dir, FILE_NAME) : null;
  let dirty = false;
  let loadError = null;
  let writeError = null;
  let flushQueue = Promise.resolve();
  let tmpCounter = 0;
  function loadFailure(message) {
    loadError = message;
    report(`token-meter: ${message}`);
  }
  function evictOldest() {
    let oldest = null;
    for (const record of records.values()) {
      if (!oldest || record.updatedAt < oldest.updatedAt)
        oldest = record;
    }
    if (!oldest)
      return null;
    records.delete(oldest.id);
    return oldest;
  }
  function trimToLimit() {
    let dropped = 0;
    while (records.size > limit) {
      if (!evictOldest())
        break;
      dropped += 1;
    }
    if (dropped > 0) {
      report(`token-meter: recording store: dropped ${dropped} least-recent recording${dropped === 1 ? "" : "s"} (max ${limit})`);
    }
  }
  function readRecord(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw))
      return { reason: "not an object" };
    if (typeof raw.id !== "string" || !SESSION_ID.test(raw.id))
      return { reason: "invalid session id" };
    if (!isTime(raw.startedAt))
      return { reason: "startedAt is not a finite positive timestamp" };
    if (raw.endedAt !== null && !isTime(raw.endedAt)) {
      return { reason: "endedAt is neither null nor a finite positive timestamp" };
    }
    if (!isTime(raw.updatedAt))
      return { reason: "updatedAt is not a finite positive timestamp" };
    if (!Array.isArray(raw.series) || !Array.isArray(raw.seriesLong) || !Array.isArray(raw.seriesWide)) {
      return { reason: "series fields are not arrays" };
    }
    const series = normalizeSeries(raw.series, "v", CAPS.series, null);
    const seriesLong = normalizeSeries(raw.seriesLong, "long", CAPS.seriesLong, null);
    const seriesWide = normalizeSeries(raw.seriesWide, "wide", CAPS.seriesWide, null);
    const invalid = series.invalid + seriesLong.invalid + seriesWide.invalid;
    if (invalid > 0) {
      report(`token-meter: recording store: ${raw.id}: ignored ${invalid} invalid sample${invalid === 1 ? "" : "s"} from ${file}`);
    }
    if (series.points.length + seriesLong.points.length + seriesWide.points.length === 0) {
      return { reason: "no valid samples" };
    }
    return {
      record: {
        id: raw.id,
        startedAt: raw.startedAt,
        endedAt: raw.endedAt,
        updatedAt: raw.updatedAt,
        series: series.points,
        seriesLong: seriesLong.points,
        seriesWide: seriesWide.points
      }
    };
  }
  function load() {
    if (!dir)
      return;
    try {
      for (const name of readdirSync(dir)) {
        if (!name.startsWith(`${FILE_NAME}.tmp-`))
          continue;
        try {
          unlinkSync(path3.join(dir, name));
        } catch {}
      }
    } catch {}
    let info;
    try {
      info = statSync(file);
    } catch (error) {
      if (error?.code === "ENOENT")
        return;
      loadFailure(`recording store: could not stat ${file}: ${error?.message ?? error}`);
      return;
    }
    if (!info.isFile()) {
      loadFailure(`recording store: ${file} is not a regular file; starting empty`);
      return;
    }
    if (info.size > MAX_FILE_BYTES2) {
      loadFailure(`recording store: ${file} is ${info.size} bytes, over the ${MAX_FILE_BYTES2}-byte cap; not read`);
      return;
    }
    let text;
    try {
      text = readFileSync2(file, "utf8");
    } catch (error) {
      loadFailure(`recording store: could not read ${file}: ${error?.message ?? error}`);
      return;
    }
    if (Buffer.byteLength(text, "utf8") > MAX_FILE_BYTES2) {
      loadFailure(`recording store: ${file} grew past the ${MAX_FILE_BYTES2}-byte cap; not loaded`);
      return;
    }
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      loadFailure(`recording store: ${file} is not valid JSON; starting empty`);
      return;
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      loadFailure(`recording store: ${file} is not a recording file; starting empty`);
      return;
    }
    if (parsed.version !== VERSION) {
      const found = typeof parsed.version === "number" ? `version ${parsed.version}` : "a non-numeric version";
      loadFailure(`recording store: ${file} has ${found}; expected version ${VERSION}; starting empty`);
      return;
    }
    if (!Array.isArray(parsed.recordings)) {
      loadFailure(`recording store: ${file} has no recordings array; starting empty`);
      return;
    }
    parsed.recordings.forEach((raw, index) => {
      const result = readRecord(raw);
      if (!result.record) {
        report(`token-meter: recording store: ${file}: recording #${index + 1} ignored (${result.reason})`);
        return;
      }
      const record = result.record;
      const previous = records.get(record.id);
      if (previous) {
        if (previous.updatedAt >= record.updatedAt) {
          report(`token-meter: recording store: ${file}: duplicate ${record.id} ignored (older copy)`);
          return;
        }
        report(`token-meter: recording store: ${file}: duplicate ${record.id} replaced by newer copy`);
      }
      records.set(record.id, record);
    });
    trimToLimit();
  }
  function capture(collector, now) {
    if (!collector || typeof collector !== "object" || Array.isArray(collector)) {
      report("token-meter: recording store: capture needs a collector object");
      return null;
    }
    const id = collector.id;
    if (typeof id !== "string" || !SESSION_ID.test(id)) {
      report('token-meter: recording store: capture ignored (session id is not "ses…")');
      return null;
    }
    let at = now;
    if (!isTime(at)) {
      at = Date.now();
      report(`token-meter: recording ${id}: capture time is not a finite positive number; using the clock`);
    }
    const existing = records.get(id);
    let startedAt = null;
    if (isTime(collector.captureStartedAt)) {
      startedAt = collector.captureStartedAt;
    } else if (collector.captureStartedAt != null) {
      report(`token-meter: recording ${id}: captureStartedAt is not a finite positive number`);
    }
    if (startedAt === null)
      startedAt = existing ? existing.startedAt : at;
    let endedAt = null;
    if (isTime(collector.captureEndedAt)) {
      endedAt = collector.captureEndedAt;
    } else if (collector.captureEndedAt != null) {
      report(`token-meter: recording ${id}: captureEndedAt is not a finite positive number; recording stays active`);
    }
    const windowEnd = endedAt ?? at;
    const series = normalizeSeries(collector.series, "v", CAPS.series, windowEnd);
    const seriesLong = normalizeSeries(collector.seriesLong, "long", CAPS.seriesLong, windowEnd);
    const seriesWide = normalizeSeries(collector.seriesWide, "wide", CAPS.seriesWide, windowEnd);
    const invalid = series.invalid + seriesLong.invalid + seriesWide.invalid;
    if (invalid > 0) {
      report(`token-meter: recording ${id}: ignored ${invalid} invalid sample${invalid === 1 ? "" : "s"}`);
    }
    if (series.points.length + seriesLong.points.length + seriesWide.points.length === 0) {
      return existing ? copyRecord(existing) : null;
    }
    const record = {
      id,
      startedAt,
      endedAt,
      updatedAt: at,
      series: series.points,
      seriesLong: seriesLong.points,
      seriesWide: seriesWide.points
    };
    records.set(id, record);
    trimToLimit();
    dirty = true;
    const kept = records.get(id);
    return kept ? copyRecord(kept) : null;
  }
  function get(id) {
    if (typeof id !== "string")
      return null;
    const record = records.get(id);
    return record ? copyRecord(record) : null;
  }
  function recordsById() {
    return [...records.values()].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  }
  function encode() {
    const list = recordsById();
    const full = JSON.stringify({ version: VERSION, recordings: list });
    if (Buffer.byteLength(full, "utf8") <= MAX_FILE_BYTES2)
      return full;
    const prefix = `{"version":${VERSION},"recordings":[`;
    const suffix = "]}";
    const newestFirst = [...list].sort((a, b) => b.updatedAt - a.updatedAt || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    const encoded = newestFirst.map((record) => ({ record, text: JSON.stringify(record) }));
    let bytes = Buffer.byteLength(prefix + suffix, "utf8") + encoded.reduce((total, entry) => total + Buffer.byteLength(entry.text, "utf8"), 0) + Math.max(0, encoded.length - 1);
    let kept = encoded;
    let dropped = 0;
    while (kept.length > 1 && bytes > MAX_FILE_BYTES2) {
      const removed = kept.pop();
      bytes -= Buffer.byteLength(removed.text, "utf8") + (kept.length > 0 ? 1 : 0);
      records.delete(removed.record.id);
      dropped += 1;
    }
    if (bytes > MAX_FILE_BYTES2) {
      throw new Error(`one recording is larger than the ${MAX_FILE_BYTES2}-byte file cap`);
    }
    if (dropped > 0) {
      report(`token-meter: recording store: dropped ${dropped} least-recent recording${dropped === 1 ? "" : "s"} to stay under the ${MAX_FILE_BYTES2}-byte file cap`);
    }
    return prefix + kept.map((entry) => entry.text).join(",") + suffix;
  }
  async function flushOnce() {
    if (!dirty)
      return true;
    let text;
    try {
      text = encode();
    } catch (error) {
      return writeFailure(error, false);
    }
    dirty = false;
    const tmp = path3.join(dir, `${FILE_NAME}.tmp-${process.pid}-${++tmpCounter}-${Math.random().toString(36).slice(2)}`);
    try {
      await mkdir(dir, { recursive: true, mode: 448 });
      await writeFile(tmp, text, { encoding: "utf8", mode: 384, flag: "wx" });
      await chmod(tmp, 384);
      await rename(tmp, file);
      writeError = null;
      loadError = null;
      return true;
    } catch (error) {
      await unlink(tmp).catch(() => {});
      return writeFailure(error, true);
    }
  }
  function writeFailure(error, markDirty) {
    if (markDirty)
      dirty = true;
    writeError = `recording store: could not write ${file}: ${error?.message ?? error}`;
    report(`token-meter: ${writeError}`);
    return false;
  }
  function flush() {
    if (!dir)
      return Promise.resolve(true);
    const run = flushQueue.then(() => flushOnce());
    flushQueue = run.then(() => {
      return;
    }, () => {
      return;
    });
    return run;
  }
  load();
  return {
    capture,
    flush,
    get,
    get error() {
      return writeError ?? loadError;
    }
  };
}

// service/src/meter.js
var API_TIMEOUT_MS = 8000;
var HISTORY_RECONCILE_MS = 300000;
var FIRST_LOAD_BUDGET_MS = 6000;
var HOT_MS = 30000;
var COLLECTOR_TTL_MS = 10 * 60000;
var MAX_COLLECTORS = 6;
var LINEAGE_MS = 30000;
var LINEAGE_RETRY_MS = 60000;
var LINEAGE_DEPTH = 4;
var MAX_SUBAGENTS = 200;
var MAX_SUBAGENT_AGE_MS = 60 * 60000;
var SUBAGENT_HISTORY_RETRY_MS = 15000;
var TICK_MS = 250;
var MAX_RECORDINGS = 200;
var RECORDING_SAVE_MS = 5000;
var RECORDING_SCAN_MS = Math.max(100, Number(process.env.TOKEN_METER_SCAN_MS) || 30000);
var DISCOVERY_FRESH_MS = 10 * 60000;
var RECORD_FRESH_MS = Math.max(50, Number(process.env.TOKEN_METER_RECORD_FRESH_MS) || 15000);
var AUTO_STEPS = 120;
function createMeter({ base, token, dataDir, graphKey, liveRateFor }) {
  const log = (message) => console.warn(message);
  const priceOverrides = loadPriceOverrides({ dataDir, log });
  const recordings = createRecordingStore({ dataDir, log, maxSessions: MAX_RECORDINGS });
  const collectors = new Map;
  const pace = new Map;
  let stopping = false;
  const saveGraph = (collector, now) => recordings.capture({ ...collector, id: graphKey(collector.id) }, now);
  let seqEpoch = 0;
  const SEQ_STRIDE = 1e6;
  let captureError = null;
  let captureWarnAt = 0;
  let discoveryLoading = false;
  const WORKING_STATES = new Set(["streaming", "tool", "waiting-permission", "waiting-question"]);
  const working = (member) => Boolean(member.turnActive || WORKING_STATES.has(member.status));
  const makeCollector = (id) => {
    const collector = createCollector(id, pace);
    collector.seqEpoch = ++seqEpoch * SEQ_STRIDE;
    const saved = recordings.get(graphKey(id));
    collector.captureStartedAt = saved?.startedAt ?? null;
    collector.captureEndedAt = saved?.endedAt ?? null;
    collector.capturePendingRecord = Boolean(saved && !saved.endedAt);
    if (saved) {
      collector.series = saved.series;
      collector.seriesLong = saved.seriesLong;
      collector.seriesWide = saved.seriesWide;
      const last = collector.series.at(-1);
      if (saved.endedAt && last && last.v > 0) {
        const at = Math.min(saved.endedAt, last.t + 250);
        if (at > last.t)
          collector.series.push({ t: at, v: 0 });
        else
          collector.series[collector.series.length - 1] = { t: last.t, v: 0 };
      }
    }
    return collector;
  };
  const applyCaptureRecord = (collector, record) => {
    const recordAt = record?.time?.updated ?? record?.time?.created ?? null;
    const saysWorking = Boolean(record?.time?.busy && (!record?.time?.idle || record.time.busy > record.time.idle));
    const newerEvents = recordAt !== null && (collector.captureEventAt ?? 0) > recordAt;
    const preserveLive = newerEvents || saysWorking && (collector.capturePendingRecord || recordAt !== null && recordAt <= Date.now() - RECORD_FRESH_MS);
    const liveState = preserveLive ? {
      status: collector.status,
      turnActive: collector.turnActive,
      stream: collector.stream,
      pendingTools: collector.pendingTools,
      model: collector.model,
      provider: collector.provider
    } : null;
    applyRecord(collector, record);
    if (liveState)
      Object.assign(collector, liveState);
    if (record?.parentID && record.parentID !== collector.id && collector.parentId !== record.parentID) {
      collector.parentId = record.parentID;
      reindex();
    }
    collector.capturePendingRecord = false;
    collector.captureRecordKnown = true;
    if (typeof record?.time?.idle === "number")
      collector.captureFinishedAt = Math.max(collector.captureFinishedAt ?? 0, record.time.idle);
    if (working(collector))
      collector.captureEndedAt = null;
  };
  const upstreamIsLoopback = (() => {
    try {
      const host = new URL(base).hostname;
      return host === "127.0.0.1" || host === "localhost" || host === "[::1]" || host === "::1";
    } catch {
      return false;
    }
  })();
  const apiGet = async (path) => {
    if (!base)
      throw new Error("OpenCode access is not available");
    if (!upstreamIsLoopback)
      throw new Error("OpenCode access is not on loopback; refusing to send the token");
    const answer = await fetch(`${base}${path}`, {
      redirect: "error",
      headers: { authorization: `Bearer ${token}`, accept: "application/json" },
      ...typeof AbortSignal?.timeout === "function" ? { signal: AbortSignal.timeout(API_TIMEOUT_MS) } : {}
    });
    if (!answer.ok) {
      const error = new Error(`OpenCode answered ${answer.status}`);
      error.status = answer.status;
      throw error;
    }
    return answer.json();
  };
  const getCollector = (id) => {
    let collector = collectors.get(id);
    if (!collector) {
      collector = makeCollector(id);
      collectors.set(id, collector);
      reindex();
    }
    collector.touchedAt = Date.now();
    collector.watched = true;
    collector.watchedAt = collector.touchedAt;
    const watched = [...collectors.values()].filter((item) => item.watched);
    if (watched.length > MAX_COLLECTORS) {
      const idle = watched.filter((item) => item !== collector && !treeOf(item).some(working)).sort((a, b) => a.watchedAt - b.watchedAt)[0];
      if (idle)
        dropTree(idle);
    }
    refreshLineage(collector);
    readTurnStart(collector);
    if (collector.capturePendingRecord)
      learnSession(id);
    return collector;
  };
  let childIndex = null;
  const reindex = () => {
    childIndex = null;
  };
  const treeOf = (root) => {
    if (!childIndex) {
      childIndex = new Map;
      for (const collector of collectors.values()) {
        if (!collector.parentId)
          continue;
        const siblings = childIndex.get(collector.parentId);
        if (siblings)
          siblings.push(collector);
        else
          childIndex.set(collector.parentId, [collector]);
      }
    }
    const tree = [root];
    const seen = new Set([root.id]);
    const queue = [root];
    while (queue.length) {
      for (const child of childIndex.get(queue.pop().id) ?? []) {
        if (seen.has(child.id))
          continue;
        seen.add(child.id);
        tree.push(child);
        queue.push(child);
      }
    }
    return tree;
  };
  const dropTree = (root) => {
    for (const member of treeOf(root)) {
      if (member !== root && member.watched) {
        member.parentId = null;
        reindex();
        continue;
      }
      saveGraph(member, Date.now());
      collectors.delete(member.id);
      reindex();
    }
  };
  const ensureSubagent = (id, record, parentId) => {
    let collector = collectors.get(id);
    if (!collector) {
      collector = makeCollector(id);
      collector.parentId = parentId ?? record?.parentID ?? null;
      collectors.set(id, collector);
      reindex();
    } else if (!collector.parentId && (parentId ?? record?.parentID ?? null)) {
      collector.parentId = parentId ?? record?.parentID ?? null;
      reindex();
    }
    if (record)
      applyCaptureRecord(collector, record);
    collector.touchedAt = Date.now();
    return collector;
  };
  const refreshLineage = async (root) => {
    if (!base || !upstreamIsLoopback || root.lineageLoading)
      return;
    const now = Date.now();
    if (root.lineageAt && now - root.lineageAt < LINEAGE_MS)
      return;
    if (root.lineageTriedAt && now - root.lineageTriedAt < LINEAGE_RETRY_MS)
      return;
    root.lineageLoading = true;
    root.lineageTriedAt = now;
    try {
      const own = apiGet(`/api/session/${encodeURIComponent(root.id)}`).catch((error) => {
        log(`token-meter: could not read ${root.id}: ${error?.message ?? error}`);
        return null;
      });
      const queue = [{ id: root.id, depth: 0 }];
      const seen = new Set;
      let found = 0;
      while (queue.length && found < MAX_SUBAGENTS) {
        const { id, depth } = queue.shift();
        if (depth > LINEAGE_DEPTH)
          continue;
        const answer = await apiGet(`/api/session?parentID=${encodeURIComponent(id)}&limit=200`);
        if (!collectors.has(root.id))
          return;
        for (const record of Array.isArray(answer?.data) ? answer.data : []) {
          if (!record?.id || record.id === root.id || seen.has(record.id))
            continue;
          const quietSince = record.time?.updated ?? record.time?.created ?? 0;
          if (!collectors.has(record.id) && quietSince && Date.now() - quietSince > MAX_SUBAGENT_AGE_MS)
            continue;
          seen.add(record.id);
          found += 1;
          ensureSubagent(record.id, record, id);
          queue.push({ id: record.id, depth: depth + 1 });
          if (found >= MAX_SUBAGENTS)
            break;
        }
      }
      const ownAnswer = await own;
      if (ownAnswer?.data)
        applyCaptureRecord(root, ownAnswer.data);
      root.lineageAt = Date.now();
      root.lineageTriedAt = 0;
    } catch (error) {
      log(`token-meter: could not read the subagents of ${root.id}: ${error?.message ?? error}`);
    } finally {
      root.lineageLoading = false;
    }
  };
  const learning = new Set;
  const missedAt = new Map;
  const automaticCollector = (id) => {
    if (!/^ses[\w-]{1,120}$/.test(id))
      return null;
    if (collectors.has(id))
      return collectors.get(id);
    if (collectors.size >= MAX_RECORDINGS) {
      const oldest = [...collectors.values()].filter((item) => !item.watched && !treeOf(item).some(working)).sort((a, b) => a.touchedAt - b.touchedAt)[0];
      if (oldest)
        dropTree(oldest);
      else {
        captureError = `automatic graph recording reached ${MAX_RECORDINGS} simultaneous sessions`;
        if (Date.now() - captureWarnAt > RECORDING_SCAN_MS) {
          captureWarnAt = Date.now();
          log(`token-meter: ${captureError}`);
        }
        return null;
      }
    }
    captureError = null;
    const collector = makeCollector(id);
    collectors.set(id, collector);
    reindex();
    return collector;
  };
  const learnSession = async (id) => {
    if (stopping || !base || !upstreamIsLoopback || learning.has(id))
      return;
    const now = Date.now();
    if (missedAt.has(id) && now - missedAt.get(id) < LINEAGE_RETRY_MS)
      return;
    learning.add(id);
    try {
      let cursor = id;
      const seen = new Set;
      let learned = false;
      for (let depth = 0;depth <= LINEAGE_DEPTH; depth += 1) {
        if (seen.has(cursor))
          break;
        seen.add(cursor);
        const record = (await apiGet(`/api/session/${encodeURIComponent(cursor)}`))?.data;
        if (stopping)
          return;
        if (!record?.id)
          break;
        learned = true;
        const member = automaticCollector(record.id);
        if (!member)
          break;
        member.captureLastCheckedAt = Date.now();
        applyCaptureRecord(member, record);
        const parentId = record.parentID;
        if (!parentId)
          break;
        if (collectors.has(parentId))
          break;
        cursor = parentId;
      }
      if (learned)
        missedAt.delete(id);
      else {
        if (missedAt.size > 500)
          missedAt.clear();
        missedAt.set(id, Date.now());
      }
    } catch (error) {
      if (missedAt.size > 500)
        missedAt.clear();
      missedAt.set(id, Date.now());
      log(`token-meter: could not place ${id}: ${error?.message ?? error}`);
    } finally {
      learning.delete(id);
    }
  };
  const readTurnStart = async (collector, force = false) => {
    if (!base || !upstreamIsLoopback || collector.turnStartLoading)
      return;
    const now = Date.now();
    if (!force && collector.turnStartedAt)
      return;
    if (now - collector.turnStartTriedAt < LINEAGE_RETRY_MS)
      return;
    collector.turnStartLoading = true;
    collector.turnStartTriedAt = now;
    try {
      const answer = await apiGet(`/api/session/${encodeURIComponent(collector.id)}/message?type=user&limit=1&order=desc`);
      const created = answer?.data?.[0]?.time?.created;
      if (typeof created === "number" && created > collector.turnStartedAt)
        collector.turnStartedAt = created;
    } catch (error) {
      log(`token-meter: could not read the turn start of ${collector.id}: ${error?.message ?? error}`);
    } finally {
      collector.turnStartLoading = false;
    }
  };
  const dispatch = (event) => {
    if (stopping || !wantsEvent(event?.type))
      return;
    const sessionId = event?.data?.sessionID ?? event?.data?.form?.sessionID;
    if (sessionId) {
      const existed = collectors.has(sessionId);
      const collector = automaticCollector(sessionId);
      if (!collector)
        return;
      if (!existed && /^session\.(text|reasoning|tool\.input)\./.test(event.type)) {
        collector.status = "streaming";
        collector.turnActive = true;
      }
      collector.touchedAt = Date.now();
      collector.captureEventAt = Math.max(collector.captureEventAt ?? 0, typeof event.created === "number" ? event.created : Date.now());
      if (/^session\.execution\.(succeeded|failed|interrupted)$/.test(event.type))
        collector.captureFinishedAt = collector.captureEventAt;
      collector.capturePendingRecord = false;
      applyEvent(collector, event);
      if (working(collector))
        collector.captureEndedAt = null;
      if (!collector.captureStartedAt || !working(collector))
        sampleCollector(collector, Date.now(), treeOf(collector));
      if (!collector.captureRecordKnown)
        learnSession(sessionId);
      return;
    }
    for (const collector of collectors.values())
      applyEvent(collector, event);
  };
  const discoverRunning = async () => {
    if (discoveryLoading || stopping || !base || !upstreamIsLoopback)
      return;
    discoveryLoading = true;
    try {
      const answer = await apiGet(`/api/session?limit=${MAX_RECORDINGS}`);
      if (stopping)
        return;
      const rows = Array.isArray(answer?.data) ? answer.data : [];
      const listed = new Set(rows.map((record) => record?.id));
      for (const record of rows) {
        const busy = record?.time?.busy;
        const idle = record?.time?.idle;
        const known = collectors.get(record?.id);
        if (!known && !(busy && (!idle || busy > idle)))
          continue;
        if (!known && !(record?.time?.updated > Date.now() - DISCOVERY_FRESH_MS))
          continue;
        const collector = known ?? automaticCollector(record.id);
        if (!collector)
          continue;
        collector.captureLastCheckedAt = Date.now();
        applyCaptureRecord(collector, record);
        if (record.parentID && !collectors.has(record.parentID))
          learnSession(record.id);
      }
      const unseen = [...collectors.values()].filter((item) => (working(item) || item.capturePendingRecord) && !listed.has(item.id)).sort((a, b) => (a.captureLastCheckedAt ?? 0) - (b.captureLastCheckedAt ?? 0)).slice(0, 8);
      await Promise.all(unseen.map(async (collector) => {
        collector.captureLastCheckedAt = Date.now();
        try {
          const record = (await apiGet(`/api/session/${encodeURIComponent(collector.id)}`))?.data;
          if (!stopping && record)
            applyCaptureRecord(collector, record);
        } catch (error) {
          if (stopping)
            return;
          if (error.status === 404) {
            sessionGone(collector);
            collector.captureFinishedAt = Date.now();
            collector.capturePendingRecord = false;
          } else
            log(`token-meter: could not reconcile graph ${collector.id}: ${error?.message ?? error}`);
        }
      }));
    } catch (error) {
      log(`token-meter: could not discover running graphs: ${error?.message ?? error}`);
    } finally {
      discoveryLoading = false;
    }
  };
  const sampleCollector = (collector, now, tree) => {
    const active = tree.some(working);
    if (active) {
      collector.capturePendingRecord = false;
      collector.captureEndedAt = null;
      collector.captureStartedAt ??= now;
      for (const member of tree) {
        const stream = member.stream;
        const live = member.status === "streaming" && stream?.model && !stream.streamedAt ? liveRateFor?.([member.id], stream.model, now) : null;
        if (stream)
          stream.engineRate = live && live.observedAt >= stream.started ? live.tps : null;
      }
      tick(collector, now, tree);
      collector.captureDirty = true;
    } else if (collector.capturePendingRecord) {
      tick(collector, now, tree);
    } else if (collector.captureStartedAt && !collector.captureEndedAt) {
      const last = collector.series.at(-1)?.t ?? null;
      const settleAt = last === null ? now : last + 250;
      if (!collector.series.some((point) => point.v > 0) && !collector.seriesWide.some((bucket) => bucket.sum > 0) && !recordings.get(graphKey(collector.id))) {
        collector.captureStartedAt = null;
        collector.captureEndedAt = null;
        collector.capturePendingRecord = false;
        collector.captureDirty = false;
        collector.series = [];
        collector.seriesLong = [];
        collector.seriesWide = [];
        return;
      }
      const end = Math.max(collector.captureFinishedAt ?? 0, settleAt);
      tickFinal(collector, settleAt, tree);
      collector.captureEndedAt = end;
      saveGraph(collector, end);
      collector.captureDirty = false;
    }
    if (!collector.watched && collector.historyAt === 0 && collector.steps.length > AUTO_STEPS) {
      collector.steps.splice(0, collector.steps.length - AUTO_STEPS);
    }
  };
  const recordingWire = (collector) => ({
    state: collector.captureStartedAt ? collector.captureEndedAt ? "saved" : "live" : "unrecorded",
    startedAt: collector.captureStartedAt ?? null,
    endedAt: collector.captureEndedAt ?? null,
    lastSampleAt: collector.series.at(-1)?.t ?? null,
    error: recordings.error ?? captureError
  });
  const ticker = setInterval(() => {
    const now = Date.now();
    for (const collector of [...collectors.values()]) {
      const tree = treeOf(collector);
      const active = tree.some(working);
      if (!active && now - Math.max(collector.watchedAt, collector.touchedAt) > COLLECTOR_TTL_MS) {
        dropTree(collector);
        continue;
      }
      sampleCollector(collector, now, tree);
      if (!collector.watched || now - collector.watchedAt > HOT_MS)
        continue;
      refreshLineage(collector);
      for (const member of tree) {
        const mayLoad = member !== collector && member.historyAt === 0 && !member.loading && !member.turnActive && member.status !== "streaming" && now - member.historyTriedAt >= SUBAGENT_HISTORY_RETRY_MS;
        if (mayLoad)
          loadHistory(member, apiGet, 0, { stepsOnly: true });
      }
    }
  }, TICK_MS);
  ticker.unref?.();
  const saveTimer = setInterval(() => {
    for (const collector of collectors.values()) {
      if (!collector.captureDirty)
        continue;
      saveGraph(collector, Date.now());
      collector.captureDirty = false;
    }
    recordings.flush();
  }, RECORDING_SAVE_MS);
  const discoveryTimer = setInterval(() => void discoverRunning(), RECORDING_SCAN_MS);
  saveTimer.unref?.();
  discoveryTimer.unref?.();
  async function read(session, statusSurface, sequence, clockWindow, chatModel) {
    const collector = getCollector(session);
    const first = collector.historyAt === 0;
    if (!base || !upstreamIsLoopback)
      return { ok: false, error: "Approve Gauge in Settings → Extensions to read this session." };
    const now = Date.now();
    const stale = now - collector.historyAt > HISTORY_RECONCILE_MS && !collector.turnActive;
    const cutRetry = collector.historyCut && !collector.turnActive && now - collector.historyAt > 15000;
    if (stale)
      readTurnStart(collector, true);
    const mayLoad = !collector.loading && now - collector.historyTriedAt >= (collector.error ? 15000 : 0) && (first || stale || cutRetry);
    if (mayLoad) {
      const run = loadHistory(collector, apiGet, first ? now + FIRST_LOAD_BUDGET_MS : 0);
      if (first)
        await run;
    } else if (first && collector.loading) {
      await collector.loading;
    }
    const tree = treeOf(collector);
    const snapshotAt = Date.now();
    sampleCollector(collector, snapshotAt, tree);
    const answer = snapshot(collector, snapshotAt, tree, PRICE_BOOK, priceOverrides, chatModel);
    if (statusSurface) {
      delete answer.steps;
      if (clockWindow !== "300" && !(clockWindow === "3600" && !answer.seriesWide))
        delete answer.seriesLong;
      if (clockWindow !== "3600")
        delete answer.seriesWide;
      const { running, active } = answer.subagents;
      answer.subagents = { running, active };
      const { mode, total, billed, coverage, lowerBound } = answer.cost;
      answer.cost = { mode, total, billed: { total: billed.total }, coverage, lowerBound };
      answer.turn = { active: answer.turn.active };
      answer.rates = { top: answer.rates.top };
    } else if (sequence === String(answer.stepsSeq))
      delete answer.steps;
    return {
      ...answer,
      recording: recordingWire(collector),
      loading: Boolean(collector.loading)
    };
  }
  return {
    dispatch,
    read,
    discoverRunning,
    modelFor(sessionId) {
      const owner = collectors.get(sessionId);
      const route = owner?.stream ?? owner;
      return route?.model ? { model: route.model, provider: route.provider } : null;
    },
    setEngineFigure(sessionId, stepId, tps) {
      const collector = collectors.get(sessionId);
      return collector ? noteEngineFigure(collector, stepId, tps) : false;
    },
    async stop() {
      stopping = true;
      clearInterval(ticker);
      clearInterval(saveTimer);
      clearInterval(discoveryTimer);
      for (const collector of collectors.values())
        saveGraph(collector, Date.now());
      await recordings.flush();
    }
  };
}

// service/main.ts
var OPENCODE_URL = (process.env.OPENCHAMBER_OPENCODE_URL ?? "").replace(/\/+$/, "");
var opencodeHeaders = (accept) => ({
  Accept: accept,
  Authorization: `Bearer ${process.env.OPENCHAMBER_SERVICE_TOKEN ?? ""}`
});
var EVENT_TYPES2 = [
  "session.created",
  "session.text.started",
  "session.text.delta",
  "session.text.ended",
  "session.reasoning.started",
  "session.reasoning.delta",
  "session.reasoning.ended",
  "session.tool.input.started",
  "session.tool.input.delta",
  "session.tool.input.ended",
  "session.tool.called",
  "session.tool.success",
  "session.tool.failed",
  "session.shell.started",
  "session.shell.ended",
  "session.compaction.started",
  "session.compaction.ended",
  "session.compaction.failed",
  "session.step.started",
  "session.step.first-token",
  "session.step.streamed",
  "session.step.ended",
  "session.step.failed",
  "session.usage.updated",
  "session.execution.started",
  "session.execution.succeeded",
  "session.execution.failed",
  "session.execution.interrupted",
  "permission.asked",
  "permission.replied",
  "form.created",
  "form.replied",
  "form.cancelled"
];
var filterTypes = true;
var serviceHost = createServiceHost({ env: process.env });
var port = Number(process.env.OPENCHAMBER_SERVICE_PORT);
var token = process.env.OPENCHAMBER_SERVICE_TOKEN ?? "";
if (!Number.isInteger(port) || port <= 0 || !token) {
  console.error("OPENCHAMBER_SERVICE_PORT and OPENCHAMBER_SERVICE_TOKEN are required");
  process.exit(1);
}
var WINDOW_MS2 = 1000;
var CURVE_WINDOW_MS = 30000;
var CURVE_BUCKETS = 24;
var SAMPLE_LIMIT = 20000;
var RETRY_BASE_MS = 1000;
var RETRY_MAX_MS = 15000;
var SESSION_ID_MAX = 256;
var MODEL_NAME_MAX = 256;
var RESUME_GAP_MS = 15000;
var CALIBRATION_WEIGHT = 0.3;
var MIN_CALIBRATION_FACTOR = 0.25;
var MAX_CALIBRATION_FACTOR = 4;
var calibration = new Map;
var currentModel = "*";
var calibrationFactor = () => calibration.get(currentModel) ?? 1;
var estimateTokens = (chars) => Math.round(tokensFromChars(chars) * calibrationFactor());
var calibrate2 = (model, chars, generated) => {
  if (!Number.isFinite(chars) || chars <= 0)
    return;
  if (!Number.isFinite(generated) || generated <= 0)
    return;
  const heuristic = tokensFromChars(chars);
  if (heuristic <= 0)
    return;
  const ratio = generated / heuristic;
  const factor = Math.min(MAX_CALIBRATION_FACTOR, Math.max(MIN_CALIBRATION_FACTOR, ratio));
  const previous = calibration.get(model) ?? 1;
  calibration.set(model, previous + (factor - previous) * CALIBRATION_WEIGHT);
};
var MAX_STREAM_GAP_MS = 1000;
var SESSIONS_CAP = 20;
var STATE_FILE_CAP = SESSIONS_CAP * 2;
var PERSIST_DEBOUNCE_MS = 1500;
var PERSIST_VERSION = 1;
var cacheRate = (hit, miss) => hit + miss > 0 ? hit / (hit + miss) * 100 : null;
function emptyCache() {
  return {
    startedAt: null,
    steps: 0,
    sessions: new Set,
    hit: 0,
    miss: 0,
    write: 0,
    input: 0,
    output: 0,
    reasoning: 0,
    cost: 0,
    last: null,
    list: 0,
    valued: 0,
    priced: 0,
    prevHitRate: null,
    turnBase: null,
    lastStep: null
  };
}
var stepUsageFrom = (tokens, cost, list) => {
  const block = readRecord(tokens.cache);
  return {
    input: readNumber(tokens.input),
    cacheRead: block ? readNumber(block.read) : 0,
    cacheWrite: block ? readNumber(block.write) : 0,
    output: readNumber(tokens.output),
    reasoning: readNumber(tokens.reasoning),
    cost,
    hasCache: block !== null,
    list
  };
};
var stepListValue = (step, tokens) => {
  const price = resolveListPrice(step.provider, step.model);
  if (!price)
    return null;
  const block = readRecord(tokens.cache);
  const value = listValue(price, {
    input: readNumber(tokens.input),
    cacheRead: block ? readNumber(block.read) : 0,
    cacheWrite: block ? readNumber(block.write) : 0,
    output: readNumber(tokens.output),
    reasoning: readNumber(tokens.reasoning)
  });
  return Number.isFinite(value) ? value : null;
};
var foldCacheStep = (agg, sessionId, messageID, usage, now) => {
  const last = agg.last;
  const before = agg.lastStep;
  const retrying = before !== null && before.sessionId === sessionId && before.messageID === messageID;
  if (retrying && before) {
    agg.output -= before.output;
    agg.reasoning -= before.reasoning;
    agg.cost -= before.cost;
    agg.list -= before.list;
    if (before.valued)
      agg.valued = Math.max(0, agg.valued - 1);
    if (before.priced)
      agg.priced = Math.max(0, agg.priced - 1);
    agg.steps = Math.max(0, agg.steps - 1);
    if (before.cached) {
      agg.hit -= before.hit;
      agg.miss -= before.miss;
      agg.input -= before.input;
      agg.write -= before.write;
    }
  }
  if (agg.startedAt === null)
    agg.startedAt = now;
  agg.sessions.add(sessionId);
  agg.steps += 1;
  agg.output += usage.output;
  agg.reasoning += usage.reasoning;
  agg.cost += usage.cost;
  agg.valued += 1;
  if (usage.list !== null) {
    agg.list += usage.list;
    agg.priced += 1;
  }
  const hit = usage.cacheRead;
  const miss = usage.input + usage.cacheWrite;
  agg.lastStep = {
    sessionId,
    messageID,
    cost: usage.cost,
    list: usage.list ?? 0,
    valued: true,
    priced: usage.list !== null,
    output: usage.output,
    reasoning: usage.reasoning,
    cached: usage.hasCache,
    hit,
    miss,
    input: usage.input,
    write: usage.cacheWrite
  };
  if (!usage.hasCache) {
    if (retrying && before?.cached && last?.messageID === messageID)
      agg.last = null;
    return;
  }
  agg.hit += hit;
  agg.miss += miss;
  agg.write += usage.cacheWrite;
  agg.input += usage.input;
  const repeatsPoint = last !== null && last.sessionId === sessionId && last.messageID === messageID;
  const previous = repeatsPoint ? agg.prevHitRate : last?.hitRate ?? null;
  const hitRate = cacheRate(hit, miss);
  agg.last = {
    at: now,
    sessionId,
    messageID,
    hit,
    miss,
    hitRate,
    delta: hitRate !== null && previous !== null ? hitRate - previous : null,
    output: usage.output,
    reasoning: usage.reasoning,
    input: usage.input,
    write: usage.cacheWrite
  };
  agg.prevHitRate = previous;
};
var recordCacheStep = (sessionId, messageID, usage, now) => {
  if (!sessionId)
    return;
  let folded = false;
  for (const root of watchedRootsFor(sessionId)) {
    const state = sessionStates.get(root);
    if (state) {
      foldCacheStep(state.cache, sessionId, messageID, usage, now);
      folded = true;
    }
  }
  if (folded)
    schedulePersist();
};
var watchedRootsFor = (sessionId) => {
  const roots = [];
  const seen = new Set;
  let cursor = sessionId;
  while (cursor && !seen.has(cursor)) {
    seen.add(cursor);
    if (watched.has(cursor) || cursor === watch?.sessionId || activeRoots.has(cursor))
      roots.push(cursor);
    cursor = sessionParents.get(cursor);
  }
  return roots;
};
var sessionIdsFor = (requested) => {
  if (!requested)
    return [];
  const ids = new Set([requested]);
  for (const [child, parent] of sessionParents) {
    let cursor = parent;
    const seen = new Set;
    while (cursor && !seen.has(cursor)) {
      seen.add(cursor);
      if (cursor === requested) {
        ids.add(child);
        break;
      }
      cursor = sessionParents.get(cursor);
    }
  }
  return [...ids];
};
var cacheWire = (agg) => agg.steps === 0 ? null : {
  startedAt: agg.startedAt,
  steps: agg.steps,
  sessions: agg.sessions.size,
  hit: agg.hit,
  miss: agg.miss,
  hitRate: cacheRate(agg.hit, agg.miss),
  write: agg.write,
  input: agg.input,
  output: agg.output,
  reasoning: agg.reasoning,
  cost: agg.cost,
  last: agg.last,
  prevHitRate: agg.prevHitRate,
  value: agg.priced > 0 ? agg.list : null,
  unpriced: Math.max(0, agg.valued - agg.priced),
  unvalued: Math.max(0, agg.steps - agg.valued)
};
var cacheMemory = (agg) => ({
  ...agg,
  sessions: [...agg.sessions].slice(-60)
});
var restoreCache = (raw) => {
  const rec = readRecord(raw);
  if (!rec)
    return emptyCache();
  const agg = emptyCache();
  agg.startedAt = typeof rec.startedAt === "number" && Number.isFinite(rec.startedAt) ? rec.startedAt : null;
  agg.steps = readNumber(rec.steps);
  const sessions = Array.isArray(rec.sessions) ? rec.sessions : [];
  for (const id of sessions.slice(-60))
    if (typeof id === "string" && id)
      agg.sessions.add(id);
  agg.hit = readNumber(rec.hit);
  agg.miss = readNumber(rec.miss);
  agg.write = readNumber(rec.write);
  agg.input = readNumber(rec.input);
  agg.output = readNumber(rec.output);
  agg.reasoning = readNumber(rec.reasoning);
  agg.cost = readNumber(rec.cost);
  agg.list = readNumber(rec.list);
  agg.valued = readNumber(rec.valued);
  agg.priced = readNumber(rec.priced);
  const last = readRecord(rec.last);
  if (last && typeof last.sessionId === "string") {
    agg.last = {
      at: readNumber(last.at),
      sessionId: last.sessionId,
      messageID: readString(last.messageID),
      hit: readNumber(last.hit),
      miss: readNumber(last.miss),
      hitRate: typeof last.hitRate === "number" && Number.isFinite(last.hitRate) ? last.hitRate : null,
      delta: typeof last.delta === "number" && Number.isFinite(last.delta) ? last.delta : null,
      output: readNumber(last.output),
      reasoning: readNumber(last.reasoning),
      input: readNumber(last.input),
      write: readNumber(last.write)
    };
  }
  agg.prevHitRate = typeof rec.prevHitRate === "number" && Number.isFinite(rec.prevHitRate) ? rec.prevHitRate : null;
  const base = readRecord(rec.turnBase);
  if (base) {
    agg.turnBase = {
      hit: readNumber(base.hit),
      miss: readNumber(base.miss),
      steps: readNumber(base.steps),
      output: readNumber(base.output)
    };
  }
  const step = readRecord(rec.lastStep);
  if (step && typeof step.sessionId === "string" && typeof step.messageID === "string") {
    agg.lastStep = {
      sessionId: step.sessionId,
      messageID: step.messageID,
      cost: readNumber(step.cost),
      list: readNumber(step.list),
      valued: step.valued === true,
      priced: step.priced === true,
      output: readNumber(step.output),
      reasoning: readNumber(step.reasoning),
      cached: step.cached === true,
      hit: readNumber(step.hit),
      miss: readNumber(step.miss),
      input: readNumber(step.input),
      write: readNumber(step.write)
    };
  }
  return agg;
};
var samples = [];
var partChars = new Map;
var deltaParts = new Set;
var deltaToolCalls = new Set;
var messageChars = new Map;
var chatModel = null;
var watch = null;
var connection = "idle";
var lastError = null;
var lastErrorKind = null;
var streamLostAt = null;
var busy = false;
var controller = null;
var retryTimer = null;
var retryDelay = RETRY_BASE_MS;
var turnExecAt = null;
var turnStartedAt = null;
var turnLastCharAt = null;
var turnChars = 0;
var turnReasoningChars = 0;
var turnActiveMs = 0;
var turnWaitMs = 0;
var waitStartAt = null;
var activeToolIds = new Set;
var turnToolMs = 0;
var toolStartAt = null;
var steps2 = new Map;
var turnStepOrder = [];
var pendingToolStep = new Map;
var fbChars = -1;
var fbTps = NaN;
var lastTurn = null;
var cache = emptyCache();
var pendingPermissions = new Set;
var pendingQuestions = new Set;
var waitingKind = () => pendingPermissions.size > 0 ? "permission" : pendingQuestions.size > 0 ? "question" : null;
var clearTurn = () => {
  turnExecAt = null;
  turnStartedAt = null;
  turnLastCharAt = null;
  turnChars = 0;
  turnReasoningChars = 0;
  turnActiveMs = 0;
  turnWaitMs = 0;
  waitStartAt = null;
  turnToolMs = 0;
  toolStartAt = null;
  fbChars = -1;
  fbTps = NaN;
  for (const id of turnStepOrder)
    steps2.delete(id);
  turnStepOrder = [];
};
var sessionStates = new Map;
var watched = new Set;
var sessionParents = new Map;
var SESSION_PARENTS_CAP = 4096;
var capSessionParents = () => {
  while (sessionParents.size > SESSION_PARENTS_CAP) {
    const oldest = sessionParents.keys().next();
    if (oldest.done)
      break;
    sessionParents.delete(oldest.value);
  }
};
var BACKGROUND_ROOT_CAP = 8;
var activeRoots = new Map;
var lookedUp = new Set;
var deferredEvents = new Map;
var TRACKED_CAP = SESSIONS_CAP;
var createSessionState = (sessionId) => ({
  sessionId,
  currentModel: "*",
  chatModel: null,
  lastSeenAt: Date.now(),
  samples: [],
  partChars: new Map,
  deltaParts: new Set,
  deltaToolCalls: new Set,
  messageChars: new Map,
  busy: false,
  turnExecAt: null,
  turnStartedAt: null,
  turnLastCharAt: null,
  turnChars: 0,
  turnReasoningChars: 0,
  turnActiveMs: 0,
  turnWaitMs: 0,
  waitStartAt: null,
  activeToolIds: new Set,
  turnToolMs: 0,
  toolStartAt: null,
  steps: new Map,
  turnStepOrder: [],
  pendingToolStep: new Map,
  prefills: new Map,
  fbChars: -1,
  fbTps: NaN,
  lastTurn: null,
  cache: emptyCache(),
  pendingPermissions: new Set,
  pendingQuestions: new Set
});
var activeSession = createSessionState("");
var activeSessionId = null;
var inSession = false;
var trimSessionStates = () => {
  while (sessionStates.size > TRACKED_CAP) {
    let oldestKey = null;
    let oldestAt = Infinity;
    for (const [key, value] of sessionStates) {
      if (key === activeSessionId || watched.has(key) || key === watch?.sessionId)
        continue;
      if (activeRoots.has(key))
        continue;
      if (value.lastSeenAt < oldestAt) {
        oldestAt = value.lastSeenAt;
        oldestKey = key;
      }
    }
    if (oldestKey === null)
      break;
    sessionStates.delete(oldestKey);
  }
};
var trackSession = (sessionId) => {
  const existing = sessionStates.get(sessionId);
  if (existing) {
    existing.lastSeenAt = Date.now();
    return existing;
  }
  const created = createSessionState(sessionId);
  sessionStates.set(sessionId, created);
  trimSessionStates();
  return created;
};
var loadState = (state) => {
  if (inSession)
    throw new Error("loadState called while already inside a session");
  activeSession = state;
  activeSessionId = state.sessionId || null;
  inSession = true;
  currentModel = state.currentModel;
  chatModel = state.chatModel;
  samples = state.samples;
  partChars = state.partChars;
  deltaParts = state.deltaParts;
  deltaToolCalls = state.deltaToolCalls;
  messageChars = state.messageChars;
  busy = state.busy;
  turnExecAt = state.turnExecAt;
  turnStartedAt = state.turnStartedAt;
  turnLastCharAt = state.turnLastCharAt;
  turnChars = state.turnChars;
  turnReasoningChars = state.turnReasoningChars;
  turnActiveMs = state.turnActiveMs;
  turnWaitMs = state.turnWaitMs;
  waitStartAt = state.waitStartAt;
  activeToolIds = state.activeToolIds;
  turnToolMs = state.turnToolMs;
  toolStartAt = state.toolStartAt;
  steps2 = state.steps;
  turnStepOrder = state.turnStepOrder;
  pendingToolStep = state.pendingToolStep;
  fbChars = state.fbChars;
  fbTps = state.fbTps;
  lastTurn = state.lastTurn;
  cache = state.cache;
  pendingPermissions = state.pendingPermissions;
  pendingQuestions = state.pendingQuestions;
};
var enterSession = (sessionId) => {
  if (inSession)
    throw new Error("enterSession called while already inside a session");
  loadState(trackSession(sessionId));
};
var saveRegisters = () => {
  if (!inSession)
    return;
  const state = activeSession;
  state.currentModel = currentModel;
  state.chatModel = chatModel;
  state.lastSeenAt = Date.now();
  state.samples = samples;
  state.partChars = partChars;
  state.deltaParts = deltaParts;
  state.deltaToolCalls = deltaToolCalls;
  state.messageChars = messageChars;
  state.busy = busy;
  state.turnExecAt = turnExecAt;
  state.turnStartedAt = turnStartedAt;
  state.turnLastCharAt = turnLastCharAt;
  state.turnChars = turnChars;
  state.turnReasoningChars = turnReasoningChars;
  state.turnActiveMs = turnActiveMs;
  state.turnWaitMs = turnWaitMs;
  state.waitStartAt = waitStartAt;
  state.activeToolIds = activeToolIds;
  state.turnToolMs = turnToolMs;
  state.toolStartAt = toolStartAt;
  state.steps = steps2;
  state.turnStepOrder = turnStepOrder;
  state.pendingToolStep = pendingToolStep;
  state.fbChars = fbChars;
  state.fbTps = fbTps;
  state.lastTurn = lastTurn;
  state.cache = cache;
  state.pendingPermissions = pendingPermissions;
  state.pendingQuestions = pendingQuestions;
};
var leaveSession = () => {
  if (!inSession)
    return;
  saveRegisters();
  inSession = false;
  activeSessionId = null;
};
var blankSession = createSessionState("");
var statePaths = () => {
  const override = process.env.OPENCHAMBER_GAUGE_STATE;
  if (override)
    return [override];
  const dataDir = process.env.OPENCHAMBER_SERVICE_DATA_DIR;
  const fallback = path4.join(os2.tmpdir(), "openchamber-gauge-state.json");
  return dataDir ? [path4.join(dataDir, "state.json"), fallback] : [fallback];
};
var legacyStatePath = () => {
  if (process.env.OPENCHAMBER_GAUGE_STATE)
    return null;
  const entry = process.argv[1];
  return entry ? path4.join(path4.dirname(entry), ".gauge-state.json") : null;
};
var memoryOf = (state) => ({
  lastTurn: state.lastTurn,
  cache: cacheMemory(state.cache)
});
var readSessions = (file) => {
  try {
    const parsed = JSON.parse(fs2.readFileSync(file, "utf8"));
    if (!parsed || parsed.version !== PERSIST_VERSION || !parsed.sessions)
      return {};
    const out = {};
    for (const [id, raw] of Object.entries(parsed.sessions)) {
      if (id && raw && typeof raw === "object")
        out[id] = raw;
    }
    return out;
  } catch {
    return {};
  }
};
var readModels = (file) => {
  try {
    const parsed = JSON.parse(fs2.readFileSync(file, "utf8"));
    const out = {};
    const models = parsed && typeof parsed.models === "object" ? parsed.models : null;
    if (models) {
      for (const [key, value] of Object.entries(models)) {
        if (key && typeof value === "number" && Number.isFinite(value))
          out[key] = value;
      }
    }
    return out;
  } catch {
    return {};
  }
};
var readEngineModels = (file) => {
  try {
    const parsed = JSON.parse(fs2.readFileSync(file, "utf8"));
    return Array.isArray(parsed?.engines) ? parsed.engines.filter((id) => typeof id === "string" && id.length > 0 && id !== "*" && id.length <= MODEL_NAME_MAX).slice(-32) : [];
  } catch {
    return [];
  }
};
var legacyConsumed = false;
var readPersisted = () => {
  const legacy = legacyStatePath();
  for (const file of [...statePaths().slice(0, 1), ...legacy ? [legacy] : [], ...statePaths().slice(1)]) {
    const sessions = readSessions(file);
    if (Object.keys(sessions).length === 0)
      continue;
    for (const [model, factor] of Object.entries(readModels(file))) {
      calibration.set(model, factor);
    }
    for (const model of readEngineModels(file))
      engineModels.add(model);
    for (const [id, raw] of Object.entries(sessions)) {
      const memory = raw;
      const state = createSessionState(id);
      state.lastTurn = memory.lastTurn ?? null;
      state.cache = restoreCache(memory.cache);
      sessionStates.set(id, state);
    }
    if (legacy && file === legacy)
      legacyConsumed = true;
    return;
  }
};
var persistTimer = null;
var persistDirty = false;
var writePersisted = () => {
  const own = {};
  for (const [id, state] of sessionStates)
    own[id] = memoryOf(state);
  for (const file of statePaths()) {
    try {
      const foreign = Object.entries(readSessions(file)).filter(([id]) => own[id] === undefined);
      const sessions = { ...own };
      for (const [id, memory] of foreign.slice(0, Math.max(0, STATE_FILE_CAP - Object.keys(own).length))) {
        sessions[id] = memory;
      }
      const payload = JSON.stringify({
        version: PERSIST_VERSION,
        savedAt: Date.now(),
        sessions,
        models: { ...readModels(file), ...Object.fromEntries(calibration) },
        engines: [...new Set([...readEngineModels(file), ...engineModels])].slice(-32)
      });
      const tmp = `${file}.${process.pid}.tmp`;
      fs2.mkdirSync(path4.dirname(file), { recursive: true });
      fs2.writeFileSync(tmp, payload, "utf8");
      fs2.renameSync(tmp, file);
      const legacy = legacyStatePath();
      if (legacy && legacy !== file && legacyConsumed)
        fs2.rmSync(legacy, { force: true });
      return;
    } catch {}
  }
};
var flushPersist = () => {
  if (persistTimer) {
    clearTimeout(persistTimer);
    persistTimer = null;
  }
  if (!persistDirty)
    return;
  persistDirty = false;
  writePersisted();
};
var schedulePersist = () => {
  persistDirty = true;
  if (persistTimer)
    return;
  persistTimer = setTimeout(flushPersist, PERSIST_DEBOUNCE_MS);
  persistTimer.unref?.();
};
var resetInFlight = () => {
  if (inSession)
    return;
  for (const id of [...sessionStates.keys()]) {
    enterSession(id);
    clearTurn();
    busy = false;
    activeToolIds.clear();
    pendingToolStep.clear();
    pendingPermissions.clear();
    pendingQuestions.clear();
    waitStartAt = null;
    toolStartAt = null;
    leaveSession();
  }
};
var TIMELINE_STEP_MS = 1000;
var TIMELINE_SPAN_MS = 3600000;
var TIMELINE_SESSIONS_CAP = 50;
var TIMELINE_FILE_CAP = TIMELINE_SESSIONS_CAP * 2;
var TIMELINE_WRITE_MS = 15000;
var TIMELINE_VERSION = 1;
var timelines = new Map;
var timelineKey = (sessionId) => createHash2("sha256").update(`gauge-timeline-v1\x00${sessionId}`).digest("hex").slice(0, 16);
var timelinePaths = () => {
  const override = process.env.OPENCHAMBER_GAUGE_STATE;
  if (override)
    return [`${override}.timelines.json`];
  const dataDir = process.env.OPENCHAMBER_SERVICE_DATA_DIR;
  const fallback = path4.join(os2.tmpdir(), "openchamber-gauge-timelines.json");
  return dataDir ? [path4.join(dataDir, "timelines.json"), fallback] : [fallback];
};
var timelineFor = (sessionId) => {
  const key = timelineKey(sessionId);
  const existing = timelines.get(key);
  const now = Date.now();
  if (existing) {
    if (!existing.id)
      existing.id = sessionId;
    existing.seenAt = now;
    return existing;
  }
  const created = { id: sessionId, rates: new Map, reading: new Set, firstAt: 0, lastAt: 0, seenAt: now };
  timelines.set(key, created);
  while (timelines.size > TIMELINE_SESSIONS_CAP) {
    let oldestKey = null;
    let oldestAt = Infinity;
    for (const [hash, timeline] of timelines) {
      const live = timeline.id !== "" && (sessionStates.has(timeline.id) || watched.has(timeline.id) || timeline.id === watch?.sessionId || timeline.id === activeSessionId);
      if (live)
        continue;
      if (timeline.seenAt < oldestAt) {
        oldestAt = timeline.seenAt;
        oldestKey = hash;
      }
    }
    if (oldestKey === null)
      break;
    timelines.delete(oldestKey);
  }
  return created;
};
var recordTimeline = (sessionId, at, tps, reading = false) => {
  if (!sessionId || !Number.isFinite(at) || at <= 0)
    return;
  const timeline = timelineFor(sessionId);
  if (tps > 0 && Number.isFinite(tps)) {
    const bucket = Math.floor(at / TIMELINE_STEP_MS);
    timeline.rates.set(bucket, Math.round(tps * 10) / 10);
    if (reading)
      timeline.reading.add(bucket);
  }
  if (at > timeline.lastAt)
    timeline.lastAt = at;
  if (timeline.firstAt === 0 || at < timeline.firstAt)
    timeline.firstAt = at;
  if (at > timeline.seenAt)
    timeline.seenAt = at;
  timelineDirty = true;
  scheduleTimelineWrite();
};
var timelineDirty = false;
var timelineTimer = null;
var sweepTimelines = (now) => {
  const cutoff = Math.floor((now - TIMELINE_SPAN_MS) / TIMELINE_STEP_MS);
  for (const [hash, timeline] of timelines) {
    for (const bucket of timeline.rates.keys()) {
      if (bucket <= cutoff) {
        timeline.rates.delete(bucket);
        timeline.reading.delete(bucket);
      }
    }
    if (timeline.rates.size === 0 && timeline.lastAt <= now - TIMELINE_SPAN_MS)
      timelines.delete(hash);
  }
};
var readTimelineFile = (file) => {
  try {
    const parsed = JSON.parse(fs2.readFileSync(file, "utf8"));
    if (!parsed || parsed.version !== TIMELINE_VERSION || !parsed.sessions || typeof parsed.sessions !== "object")
      return {};
    const out = {};
    for (const [hash, raw] of Object.entries(parsed.sessions)) {
      if (!/^[0-9a-f]{16}$/.test(hash))
        continue;
      const entry = raw;
      if (!entry || typeof entry.last !== "number" || !Number.isFinite(entry.last) || entry.last <= 0)
        continue;
      const pairs = [];
      for (const pair of Array.isArray(entry.r) ? entry.r : []) {
        if (!Array.isArray(pair))
          continue;
        const [at, rate] = pair;
        if (typeof at !== "number" || !Number.isFinite(at) || at <= 0)
          continue;
        if (typeof rate !== "number" || !Number.isFinite(rate) || rate <= 0)
          continue;
        pairs.push([Math.floor(at), Math.min(rate, 1e5)]);
        if (pairs.length > TIMELINE_SPAN_MS / TIMELINE_STEP_MS)
          break;
      }
      const marked = new Set(Array.isArray(entry.p) ? entry.p.slice(0, 3600) : []);
      out[hash] = { last: Math.round(entry.last), r: pairs, p: pairs.map(([second]) => second).filter((second) => marked.has(second)) };
      if (Object.keys(out).length >= TIMELINE_FILE_CAP)
        break;
    }
    return out;
  } catch {
    return {};
  }
};
var readPersistedTimelines = () => {
  const now = Date.now();
  for (const file of timelinePaths()) {
    const stored = readTimelineFile(file);
    const hashes = Object.keys(stored);
    if (hashes.length === 0)
      return;
    for (const hash of hashes) {
      const entry = stored[hash];
      const lastAt = entry.last * 1000;
      if (lastAt < now - TIMELINE_SPAN_MS)
        continue;
      const rates = new Map;
      let firstAt = lastAt;
      for (const [bucket, rate] of entry.r) {
        if (bucket * 1000 < now - TIMELINE_SPAN_MS)
          continue;
        rates.set(bucket, rate);
        if (bucket * 1000 < firstAt)
          firstAt = bucket * 1000;
      }
      const reading = new Set(entry.p?.filter((second) => rates.has(second)));
      timelines.set(hash, { id: "", rates, reading, firstAt, lastAt, seenAt: lastAt });
    }
    return;
  }
};
var writeTimelines = () => {
  const own = {};
  for (const [hash, timeline] of timelines) {
    const pairs = [];
    for (const [bucket, rate] of timeline.rates)
      pairs.push([bucket, rate]);
    pairs.sort((a, b) => a[0] - b[0]);
    if (pairs.length === 0)
      continue;
    own[hash] = { first: pairs[0][0], last: Math.round(timeline.lastAt / 1000), r: pairs, p: [...timeline.reading] };
  }
  for (const file of timelinePaths()) {
    try {
      const floor = Date.now() - TIMELINE_SPAN_MS;
      const foreign = Object.entries(readTimelineFile(file)).filter(([hash, memory]) => own[hash] === undefined && memory.last * 1000 >= floor);
      const sessions = { ...own };
      for (const [hash, memory] of foreign.slice(0, Math.max(0, TIMELINE_FILE_CAP - Object.keys(own).length))) {
        sessions[hash] = memory;
      }
      const payload = JSON.stringify({ version: TIMELINE_VERSION, savedAt: Date.now(), sessions });
      const tmp = `${file}.${process.pid}.tmp`;
      fs2.mkdirSync(path4.dirname(file), { recursive: true });
      fs2.writeFileSync(tmp, payload, "utf8");
      fs2.renameSync(tmp, file);
      return;
    } catch {}
  }
};
var flushTimelines = () => {
  if (timelineTimer) {
    clearTimeout(timelineTimer);
    timelineTimer = null;
  }
  if (!timelineDirty)
    return;
  timelineDirty = false;
  sweepTimelines(Date.now());
  writeTimelines();
};
var scheduleTimelineWrite = () => {
  if (timelineTimer)
    return;
  timelineTimer = setTimeout(() => {
    timelineTimer = null;
    flushTimelines();
  }, TIMELINE_WRITE_MS);
  timelineTimer.unref?.();
};
var timelineSlice = (sessionId, buckets, until) => {
  const timeline = sessionId ? timelines.get(timelineKey(sessionId)) ?? null : null;
  const edge = Math.floor(until / TIMELINE_STEP_MS);
  const rates = new Array(buckets).fill(0);
  if (timeline) {
    for (const [bucket, rate] of timeline.rates) {
      if (bucket >= edge - buckets && bucket < edge)
        rates[bucket - (edge - buckets)] = rate;
    }
  }
  return {
    startAt: (edge - buckets) * TIMELINE_STEP_MS,
    at: edge * TIMELINE_STEP_MS,
    rates,
    firstAt: timeline && timeline.firstAt > 0 ? timeline.firstAt : null,
    lastAt: timeline && timeline.lastAt > 0 ? timeline.lastAt : null
  };
};
var PREFILL_MAX_MS = 3000;
var recordPrefillEntry = (state, entry) => {
  const track = state.prefills.get(entry.kind);
  if (!track || entry.processed < track.processed || entry.timeMs < track.timeMs || entry.total !== track.total) {
    state.prefills.set(entry.kind, { total: entry.total, cache: entry.cache, processed: entry.processed, timeMs: entry.timeMs, at: entry.observedAt });
    return;
  }
  if (entry.observedAt > track.at) {
    const processedDelta = entry.processed - track.processed;
    const ms = entry.timeMs - track.timeMs;
    if (processedDelta > 0 && ms > 0 && ms <= PREFILL_MAX_MS) {
      const rate = processedDelta / ms * 1000;
      if (Number.isFinite(rate) && rate > 0 && rate <= 1e5) {
        recordTimeline(state.sessionId, entry.observedAt, rate, true);
        state.samples.push({ at: entry.observedAt, chars: 0, kind: "prefill", tps: rate });
        if (state.samples.length > SAMPLE_LIMIT)
          state.samples.splice(0, state.samples.length - SAMPLE_LIMIT);
      }
    }
    track.processed = entry.processed;
    track.cache = entry.cache;
    track.timeMs = entry.timeMs;
    track.at = entry.observedAt;
  }
};
var anyBusyForPrefill = () => {
  for (const state of sessionStates.values()) {
    if (state.busy)
      return true;
  }
  for (const id of watched) {
    const state = sessionStates.get(id);
    if (state?.busy)
      return true;
  }
  return false;
};
var claimPrefills = (now) => {
  if (!anyBusyForPrefill())
    return;
  const byKey = new Map;
  for (const state of sessionStates.values()) {
    if (!state.busy)
      continue;
    byKey.set(sessionKey(state.sessionId), state);
  }
  for (const id of watched) {
    if (id === activeSessionId || !id)
      continue;
    const state = sessionStates.get(id);
    if (state)
      byKey.set(sessionKey(id), state);
  }
  if (activeSessionId) {
    const state = sessionStates.get(activeSessionId);
    if (state)
      byKey.set(sessionKey(activeSessionId), state);
  }
  if (byKey.size === 0)
    return;
  for (const entry of progressEntries(now)) {
    const state = byKey.get(entry.sessionKey);
    if (!state)
      continue;
    const { sessionKey: _ignored, ...reading } = entry;
    recordPrefillEntry(state, reading);
  }
};
var treeDescendants = (rootId) => {
  const out = [];
  for (const child of sessionParents.keys()) {
    let cursor = sessionParents.get(child);
    for (let depth = 0;cursor && depth < 32; depth += 1) {
      if (cursor === rootId) {
        out.push(child);
        break;
      }
      cursor = sessionParents.get(cursor);
    }
  }
  return out;
};
var streamingNow = (state) => state.busy && state.activeToolIds.size === 0 && state.pendingPermissions.size === 0 && state.pendingQuestions.size === 0;
var treeReading = (rootId, now) => {
  saveRegisters();
  const rootState = sessionStates.get(rootId);
  if (!rootState)
    return null;
  const members = [];
  let below = 0;
  let belowFigures = 0;
  for (const id of treeDescendants(rootId)) {
    const state = sessionStates.get(id);
    if (!state || !state.busy)
      continue;
    const figure = streamingNow(state) ? headlineFor(state, now) : null;
    const tokens = turnTokensFor(state);
    if (!figure && tokens === 0)
      continue;
    members.push({ id, tps: figure ? figure.tps : null, tokens, value: turnValueFor(state) });
    if (figure) {
      below += figure.tps;
      belowFigures += 1;
    }
  }
  if (members.length === 0)
    return null;
  const own = streamingNow(rootState) ? headlineFor(rootState, now) : null;
  const total = belowFigures > 0 ? below + (own?.tps ?? 0) : null;
  return { total, members };
};
var turnValueFor = (state) => {
  let value = 0;
  let priced = false;
  for (const id of state.turnStepOrder) {
    const step = state.steps.get(id);
    if (!step || step.list === null)
      continue;
    value += step.list;
    priced = true;
  }
  return priced ? value : null;
};
var turnTokensFor = (state) => {
  let tokens = 0;
  for (const id of state.turnStepOrder) {
    const step = state.steps.get(id);
    if (!step)
      continue;
    if (step.settled || step.endAt !== null)
      tokens += step.output + step.reasoning;
    else if (step.chars > 0)
      tokens += estimateTokens(step.chars);
  }
  return tokens;
};
var turnTtftMs = () => turnExecAt !== null && turnStartedAt !== null ? Math.max(0, turnStartedAt - turnExecAt) : null;
var stepTtft = (step) => {
  const first = step.firstTokenAt ?? step.firstCharAt;
  return step.startObserved && first !== null ? Math.max(0, first - step.startAt) : null;
};
var liveTtftMs = () => {
  const ttfts = [];
  for (const id of turnStepOrder) {
    const step = steps2.get(id);
    const delay = step && stepTtft(step);
    if (delay != null)
      ttfts.push(delay);
  }
  if (ttfts.length > 0)
    return ttfts.reduce((a, b) => a + b, 0) / ttfts.length;
  return turnTtftMs();
};
var noteWaiting = (now) => {
  if (waitingKind() !== null) {
    if (waitStartAt === null)
      waitStartAt = now;
  } else if (waitStartAt !== null) {
    turnWaitMs += now - waitStartAt;
    waitStartAt = null;
  }
};
var toolActive = () => activeToolIds.size > 0;
var noteTools = (now) => {
  if (toolActive() && waitingKind() === null) {
    if (toolStartAt === null)
      toolStartAt = now;
  } else if (toolStartAt !== null) {
    turnToolMs += now - toolStartAt;
    toolStartAt = null;
  }
};
var noteAsk = (now) => {
  noteWaiting(now);
  noteTools(now);
};
var stepFor = (messageID, now) => {
  let step = steps2.get(messageID);
  if (!step) {
    step = {
      id: messageID,
      startAt: now,
      startObserved: false,
      endAt: null,
      settled: false,
      output: 0,
      reasoning: 0,
      firstCharAt: null,
      clockOffset: 0,
      firstTokenAt: null,
      streamedAt: null,
      chars: 0,
      toolChars: 0,
      hadTool: false,
      lastDeltaAt: null,
      sawReasoning: false,
      toolSpans: [],
      toolOpen: 0,
      toolSince: null,
      model: currentModel,
      provider: null,
      list: null,
      engine: null
    };
    steps2.set(messageID, step);
    turnStepOrder.push(messageID);
    if (steps2.size > 500) {
      const oldest = steps2.keys().next();
      if (!oldest.done)
        steps2.delete(oldest.value);
    }
  }
  return step;
};
var latestOpenStepId = () => {
  for (let i = turnStepOrder.length - 1;i >= 0; i -= 1) {
    if (steps2.get(turnStepOrder[i])?.endAt === null)
      return turnStepOrder[i];
  }
  return null;
};
var closeStepTool = (step, now) => {
  if (step.toolSince !== null) {
    step.toolSpans.push([step.toolSince, Math.max(step.toolSince, now)]);
    step.toolSince = null;
  }
  step.toolOpen = 0;
};
var stepToolWithinMs = (step, fromMs, toMs) => {
  let total = 0;
  for (const [from, to] of step.toolSpans) {
    total += Math.max(0, Math.min(to, toMs) - Math.max(from, fromMs));
  }
  if (step.toolOpen > 0 && step.toolSince !== null) {
    total += Math.max(0, toMs - Math.max(step.toolSince, fromMs));
  }
  return total;
};
var generationStart = (step) => {
  if (step.firstTokenAt !== null)
    return step.firstTokenAt;
  if (step.firstCharAt === null)
    return step.startAt;
  if (step.reasoning > 0 && !step.sawReasoning)
    return step.startAt;
  return step.firstCharAt;
};
var contributeStep = (step) => {
  if (!step.startObserved)
    return null;
  const genStart = generationStart(step);
  const endRef = step.streamedAt ?? step.endAt ?? step.lastDeltaAt ?? step.startAt;
  const netMs = Math.max(0, endRef - genStart) - (step.streamedAt === null ? stepToolWithinMs(step, genStart, endRef) : 0);
  if (!(netMs >= 1))
    return null;
  let tokens;
  let real;
  if (step.settled && step.output + step.reasoning > 0) {
    tokens = step.output + step.reasoning;
    real = true;
  } else if (!step.settled && step.chars > 0) {
    tokens = estimateTokens(step.chars);
    real = false;
  } else {
    return null;
  }
  if (tokens / (netMs / 1000) > MAX_PLAUSIBLE_TOKENS_PER_SECOND)
    return null;
  return {
    tokens,
    netMs,
    real
  };
};
var sumSteps = () => {
  let tokens = 0;
  let netMs = 0;
  let real = false;
  for (const id of turnStepOrder) {
    const step = steps2.get(id);
    if (!step)
      continue;
    const part = contributeStep(step);
    if (!part)
      continue;
    tokens += part.tokens;
    netMs += part.netMs;
    real = real || part.real;
  }
  if (!(netMs >= 1) || !(tokens > 0))
    return null;
  return {
    tokens,
    netMs,
    real
  };
};
var engineModels = new Set;
var claimedEngine = new Set;
var ENGINE_WAIT_MS = 3000;
var ENGINE_CLAIM_MS = 16000;
var OPEN_ESTIMATE_MIN_MS = 1000;
var noteClaimed = (id) => {
  claimedEngine.add(id);
  if (claimedEngine.size > 256)
    claimedEngine.delete(claimedEngine.values().next().value);
};
var noteEngineModel = (model) => {
  if (model && model !== "*")
    engineModels.add(model);
};
var ENGINE_LEAD_MS = 1000;
var ENGINE_TAIL_MS = 250;
var findEngineFigure = (entries, key, model, from, to) => {
  const wanted = model && model !== "*" ? modelKey(model) : null;
  let best = null;
  for (const entry of entries) {
    if (entry.sessionKey !== key || claimedEngine.has(entry.id))
      continue;
    if (wanted && entry.modelKey && entry.modelKey !== wanted)
      continue;
    if (entry.endedAt < from - ENGINE_LEAD_MS || entry.endedAt > to + ENGINE_TAIL_MS)
      continue;
    if (!best || entry.endedAt < best.endedAt)
      best = entry;
  }
  return best;
};
var claimEngineFigures = (now, fresh = false) => {
  if (!activeSessionId)
    return;
  const claimedFor = activeSessionId;
  let entries = null;
  const key = sessionKey(claimedFor);
  const newest = turnStepOrder[turnStepOrder.length - 1];
  for (const id of turnStepOrder) {
    const step = steps2.get(id);
    if (!step || step.engine)
      continue;
    if (step.endAt === null ? id !== newest : now - step.endAt > ENGINE_CLAIM_MS)
      continue;
    entries ??= engineFigures(now, fresh);
    if (entries.length === 0)
      return;
    const found = findEngineFigure(entries, key, step.model, step.startAt, step.endAt ?? now);
    if (!found)
      continue;
    noteClaimed(found.id);
    step.engine = { tps: found.tps, tokens: found.tokens };
    noteEngineModel(step.model);
    if (found.prefillMs !== null) {
      noteEnginePrefill({ sessionKey: key, kind: "primary", requestID: found.requestID, prefillMs: found.prefillMs });
    }
    meter.setEngineFigure(claimedFor, id, found.tps);
    schedulePersist();
  }
};
var stepFigure = (step, now) => stepSpeed({
  ...step,
  firstTokenAt: step.firstTokenAt ?? (step.streamedAt !== null ? step.firstCharAt : null),
  toolMs: step.endAt === null || step.streamedAt !== null ? 0 : stepToolWithinMs(step, step.startAt, step.endAt)
}, { now, engineModels, engineWaitMs: ENGINE_WAIT_MS });
var openStepEstimate = (step, sessionId) => {
  if (!engineModels.has(step.model) || step.firstCharAt === null || step.lastDeltaAt === null)
    return null;
  const live = liveRateFor([sessionId], step.model, Date.now());
  if (live)
    return { tps: live.tps, tokens: live.tokens, source: "engine" };
  const span = step.lastDeltaAt - step.firstCharAt - stepToolWithinMs(step, step.firstCharAt, step.lastDeltaAt);
  if (span < OPEN_ESTIMATE_MIN_MS)
    return null;
  const tokens = estimateTokens(step.chars);
  const tps = plausibleRate(tokens, span);
  return tps === null ? null : { tps, tokens, source: "estimate" };
};
var headlineFor = (state, now) => {
  for (let i = state.turnStepOrder.length - 1;i >= 0; i -= 1) {
    const step = state.steps.get(state.turnStepOrder[i]);
    if (!step)
      continue;
    const figure = step.endAt === null && !step.engine ? openStepEstimate(step, state.sessionId) : stepFigure(step, now);
    if (figure)
      return figure;
  }
  return null;
};
var headlineFigure = (now) => headlineFor(activeSession, now);
var turnFigures = (now) => {
  let tokens = 0;
  let ms = 0;
  let last = null;
  let lastId = "";
  let source = "tokens";
  let anyEngine = false;
  let engineTokens = 0;
  let engineMs = 0;
  let allEngine = true;
  let counted = 0;
  for (const id of turnStepOrder) {
    const step = steps2.get(id);
    if (!step)
      continue;
    const figure = stepFigure(step, now + ENGINE_WAIT_MS);
    if (!figure)
      continue;
    tokens += figure.tokens;
    ms += figure.tokens / figure.tps * 1000;
    anyEngine = anyEngine || figure.source === "engine";
    counted += 1;
    if (figure.source === "engine") {
      engineTokens += figure.tokens;
      engineMs += figure.tokens / figure.tps * 1000;
    } else
      allEngine = false;
    last = figure;
    lastId = id;
  }
  if (!last || !(ms >= 1))
    return null;
  if (anyEngine && last.source === "engine")
    source = "engine";
  const engineAverage = allEngine && counted > 0 && engineMs >= 1 ? { tps: engineTokens / (engineMs / 1000), tokens: engineTokens, source: "engine" } : null;
  return { average: { tps: tokens / (ms / 1000), tokens, source }, last, lastId, engineAverage };
};
var patchLastStep = (sessionId, endedAt, step, prior) => {
  const state = sessionStates.get(sessionId);
  const turn = state?.lastTurn;
  if (!state || !turn || turn.endedAt !== endedAt || !wantsEngineFigure(turn.lastStep, timelineKey(step.id)))
    return;
  const found = findEngineFigure(engineFigures(Date.now(), true), sessionKey(sessionId), step.model, step.startAt, step.endAt);
  if (!found)
    return;
  noteClaimed(found.id);
  noteEngineModel(step.model);
  meter.setEngineFigure(sessionId, step.id, found.tps);
  turn.lastStep = { tps: found.tps, source: "engine", key: timelineKey(step.id) };
  turn.tokensPerSecond = prior.tokens ? (prior.tokens + found.tokens) / (prior.seconds + found.tokens / found.tps) : found.tps;
  turn.engineAverage = prior.engine;
  turn.source = "tokens";
  schedulePersist();
};
var snapshotTurnCache = () => {
  const agg = cache;
  if (agg.steps === 0)
    return null;
  const base = agg.turnBase ?? { hit: 0, miss: 0, steps: 0, output: 0 };
  const hit = Math.max(0, agg.hit - base.hit);
  const miss = Math.max(0, agg.miss - base.miss);
  const steps = Math.max(0, agg.steps - base.steps);
  const output = Math.max(0, agg.output - base.output);
  agg.turnBase = { hit: agg.hit, miss: agg.miss, steps: agg.steps, output: agg.output };
  if (steps === 0 || hit + miss === 0)
    return null;
  return { hit, miss, steps, output, hitRate: cacheRate(hit, miss) };
};
var turnSplit = (now, writeMs) => {
  const started = turnExecAt ?? turnStartedAt;
  return splitTurn({
    totalMs: started !== null ? now - started - turnWaitMs : 0,
    writeMs,
    toolMs: turnToolMs,
    readMs: takeReadMs(sessionIdsFor(activeSessionId))
  });
};
var finalizeTurn = (now) => {
  noteWaiting(now);
  noteTools(now);
  const wallMs = turnStartedAt !== null ? Math.max(1, now - turnStartedAt) : 1;
  const sum = sumSteps();
  claimEngineFigures(now, true);
  const figures = turnFigures(now);
  const recorded = [...steps2.values()];
  const localStep = recorded.some((step) => isLocalStep(step.provider, step.model, engineModels) && (step.chars || step.output || step.reasoning));
  const reported = recorded.reduce((n, step) => step.startObserved ? n + step.output + step.reasoning : n, 0);
  if (sum || figures || localStep || reported) {
    const turnCache = snapshotTurnCache();
    const writeMs = sum ? sum.netMs : 0;
    const average = figures?.engineAverage ?? figures?.average ?? null;
    const estimate = !average && !localStep && !reported && sum && !sum.real ? sum.tokens / (sum.netMs / 1000) : null;
    lastTurn = {
      tokensPerSecond: average?.tps ?? estimate,
      source: average || sum?.real || reported ? "tokens" : "estimate",
      tokens: reported || average?.tokens || sum?.tokens || estimateTokens(turnChars),
      activeMs: Math.round(writeMs),
      ttftMs: liveTtftMs(),
      hasReasoning: turnReasoningChars > 0 || [...steps2.values()].some((s) => s.reasoning > 0),
      endedAt: now,
      cache: turnCache,
      split: turnSplit(now, writeMs),
      askMs: Math.round(turnWaitMs),
      engineAverage: Boolean(figures?.engineAverage),
      ...figures ? { lastStep: { tps: figures.last.tps, source: figures.last.source, key: timelineKey(figures.lastId) } } : {}
    };
    const lastId = [...turnStepOrder].reverse().find((id) => steps2.get(id)?.endAt !== null);
    const lastStep = lastId ? steps2.get(lastId) : undefined;
    if (activeSessionId && lastId && lastStep && !lastStep.engine && lastStep.endAt !== null) {
      const sessionId = activeSessionId;
      const span = { id: lastId, startAt: lastStep.startAt, endAt: lastStep.endAt, model: lastStep.model };
      const replace = figures?.lastId === lastId ? figures.last : null;
      const prior = {
        tokens: (average?.tokens ?? 0) - (replace?.tokens ?? 0),
        seconds: (average ? average.tokens / average.tps : 0) - (replace ? replace.tokens / replace.tps : 0),
        engine: !figures || Boolean(figures.engineAverage) || average?.tokens === replace?.tokens
      };
      for (const delay of [500, 2000, 5000]) {
        const timer = setTimeout(() => patchLastStep(sessionId, now, span, prior), delay);
        timer.unref?.();
      }
    }
    schedulePersist();
    clearTurn();
    return;
  }
  if (turnStartedAt === null || turnLastCharAt === null || turnChars === 0) {
    clearTurn();
    return;
  }
  const activeMs = Math.max(1, turnActiveMs > 0 ? Math.round(turnActiveMs) : Math.min(wallMs, MAX_STREAM_GAP_MS));
  const tps = plausibleRate(estimateTokens(turnChars), activeMs);
  if (tps === null) {
    clearTurn();
    return;
  }
  const turnCache = snapshotTurnCache();
  lastTurn = {
    tokensPerSecond: tps,
    source: "estimate",
    tokens: estimateTokens(turnChars),
    activeMs,
    ttftMs: turnTtftMs(),
    hasReasoning: turnReasoningChars > 0,
    endedAt: now,
    cache: turnCache,
    split: turnSplit(now, activeMs),
    askMs: Math.round(turnWaitMs)
  };
  schedulePersist();
  clearTurn();
};
var pruneSamples = (cutoff) => {
  let expired = 0;
  while (expired < samples.length && samples[expired].at < cutoff) {
    expired += 1;
  }
  if (expired > 0)
    samples.splice(0, expired);
};
var recordChars = (messageID, partID, kind, chars, now) => {
  if (chars <= 0)
    return;
  busy = true;
  const sample = { at: now, chars, kind, tps: 0 };
  samples.push(sample);
  if (samples.length > SAMPLE_LIMIT)
    samples.splice(0, samples.length - SAMPLE_LIMIT);
  partChars.set(partID, (partChars.get(partID) ?? 0) + chars);
  messageChars.set(messageID, (messageChars.get(messageID) ?? 0) + chars);
  if (turnStartedAt === null) {
    turnStartedAt = now;
    if (turnExecAt !== null && now - turnExecAt <= MAX_STREAM_GAP_MS) {
      turnActiveMs += now - turnExecAt;
    }
  } else if (turnLastCharAt !== null && waitingKind() === null) {
    const gap = now - turnLastCharAt;
    if (gap <= MAX_STREAM_GAP_MS)
      turnActiveMs += gap;
  }
  turnLastCharAt = now;
  turnChars += chars;
  if (kind === "reasoning")
    turnReasoningChars += chars;
  if (messageID) {
    const step = stepFor(messageID, now);
    step.chars += chars;
    if (kind === "tool")
      step.toolChars += chars;
    step.lastDeltaAt = now;
    if (step.firstCharAt === null)
      step.firstCharAt = now;
    if (kind === "reasoning")
      step.sawReasoning = true;
  }
  sample.tps = headlineFigure(now)?.tps ?? lastTurn?.lastStep?.tps ?? lastTurn?.tokensPerSecond ?? 0;
  recordTimeline(activeSessionId, now, sample.tps);
  if (activeSessionId) {
    const roots = watchedRootsFor(activeSessionId);
    if (roots.length > 0) {
      const rootId = roots[0];
      const total = treeReading(rootId, now)?.total ?? null;
      if (total !== null) {
        const rootState = rootId === activeSessionId ? activeSession : sessionStates.get(rootId);
        if (rootState) {
          rootState.samples.push({ at: now, chars: 0, kind: "tree", tps: total });
          if (rootState.samples.length > SAMPLE_LIMIT)
            rootState.samples.splice(0, rootState.samples.length - SAMPLE_LIMIT);
          recordTimeline(rootId, now, total);
        }
      }
    }
  }
};
var isWatchedSession = (sessionID) => typeof sessionID === "string" && activeSessionId !== null && sessionID === activeSessionId;
var readString = (value) => typeof value === "string" ? value : "";
var readNumber = (value) => typeof value === "number" && Number.isFinite(value) ? value : 0;
var readRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value) ? value : null;
var fragmentPartID = (messageID, kind, ordinal) => {
  if (!messageID)
    return "";
  const index = typeof ordinal === "number" && Number.isInteger(ordinal) && ordinal >= 0 ? ordinal : 0;
  return `${messageID}:${kind}:${index}`;
};
var normType = (type) => type.replace(".next.", ".");
var markActive = (now) => {
  if (turnExecAt === null)
    turnExecAt = now;
  busy = true;
};
var readToolCallID = (payload) => readString(payload.callID) || readString(payload.id) || readString(payload.toolCallID);
var toolPartID = (messageID, callID) => `${messageID}:tool:${callID || "input"}`;
var settleStep = (messageID, output, reasoning, now) => {
  const generated = output + reasoning;
  if (!messageID || generated <= 0)
    return;
  const step = stepFor(messageID, now);
  if (!(step.hadTool && step.toolChars === 0)) {
    calibrate2(currentModel, messageChars.get(messageID) ?? 0, generated);
  }
  step.output = output;
  step.reasoning = reasoning;
  step.settled = true;
  if (step.endAt === null)
    step.endAt = now;
  closeStepTool(step, now);
  claimEngineFigures(now);
};
var stepMark = (step, event, now) => {
  const created = readNumber(event.created);
  return created > 0 ? created + step.clockOffset : now;
};
var eventSessionID = (event) => {
  const payload = readRecord(event.data) ?? readRecord(event.properties);
  if (!payload)
    return null;
  const direct = readString(payload.sessionID);
  if (direct)
    return direct;
  const form = readRecord(payload.form);
  return form ? readString(form.sessionID) : "";
};
var handleEvent = (event, now) => {
  const sessionId = eventSessionID(event);
  const type = normType(readString(event.type));
  if (sessionId && type === "session.created") {
    const data = readRecord(event.data) ?? readRecord(event.properties);
    const parentID = data ? readString(data.parentID) : "";
    if (parentID)
      sessionParents.set(sessionId, parentID);
    else {
      sessionParents.delete(sessionId);
      noteBackgroundRoot(sessionId, now);
    }
    if (watchedRootsFor(sessionId).length > 0)
      trackSession(sessionId);
  }
  if (!sessionId || !sessionStates.has(sessionId)) {
    if (sessionId && (type === "session.step.ended" || type === "session.step.failed")) {
      holdForLookup(sessionId, event);
    }
    return;
  }
  if (sessionId && !sessionParents.has(sessionId) && watchedRootsFor(sessionId).length === 0 && (type === "session.step.ended" || type === "session.step.failed")) {
    holdForLookup(sessionId, event);
    return;
  }
  enterSession(sessionId);
  try {
    dispatchEvent(event, now);
  } finally {
    leaveSession();
  }
};
var holdForLookup = (sessionId, event) => {
  if (watched.size === 0 && !watch?.sessionId && activeRoots.size === 0)
    return;
  if (!lookedUp.has(sessionId)) {
    lookedUp.add(sessionId);
    if (lookedUp.size > 200) {
      const oldest = lookedUp.values().next();
      if (!oldest.done)
        lookedUp.delete(oldest.value);
    }
    resolveSessionParent(sessionId);
  }
  const held = deferredEvents.get(sessionId) ?? [];
  held.push(event);
  if (held.length > 4)
    held.shift();
  deferredEvents.set(sessionId, held);
};
var fetchSessionParent = async (sessionId) => {
  if (!OPENCODE_URL)
    return null;
  try {
    const response = await fetch(`${OPENCODE_URL}/api/session/${encodeURIComponent(sessionId)}`, {
      headers: opencodeHeaders("application/json"),
      signal: AbortSignal.timeout(3000),
      redirect: "manual"
    });
    const contentType = response.headers.get("content-type") ?? "";
    if (!response.ok || !contentType.includes("json")) {
      await response.body?.cancel().catch(() => {
        return;
      });
      return null;
    }
    const body = readRecord(await response.json());
    if (!body)
      return null;
    const record = readRecord(body.data) ?? body;
    return readString(record.parentID) || readString(record.parentId);
  } catch {
    return null;
  }
};
var resolveSessionParent = async (sessionId) => {
  const parentID = await fetchSessionParent(sessionId);
  if (parentID === null) {
    deferredEvents.delete(sessionId);
    return;
  }
  if (parentID)
    sessionParents.set(sessionId, parentID);
  else
    sessionParents.delete(sessionId);
  if (watchedRootsFor(sessionId).length === 0) {
    deferredEvents.delete(sessionId);
    return;
  }
  trackSession(sessionId);
  const held = deferredEvents.get(sessionId) ?? [];
  deferredEvents.delete(sessionId);
  for (const event of held)
    handleEvent(event, Date.now());
};
var dispatchEvent = (event, now) => {
  const type = normType(readString(event.type));
  if (!type)
    return;
  const payload = readRecord(event.data) ?? readRecord(event.properties);
  if (!payload)
    return;
  if (type === "session.text.started" || type === "session.reasoning.started" || type === "session.tool.input.started" || type === "session.text.delta" || type === "session.reasoning.delta" || type === "session.tool.input.delta") {
    const step = steps2.get(readString(payload.assistantMessageID));
    if (step?.startObserved && step.firstCharAt === null)
      step.firstCharAt = stepMark(step, event, now);
  }
  if (type === "session.text.delta" || type === "session.reasoning.delta") {
    if (!isWatchedSession(payload.sessionID))
      return;
    const messageID = readString(payload.assistantMessageID);
    const delta = readString(payload.delta);
    const kind = type === "session.reasoning.delta" ? "reasoning" : "text";
    const partID = fragmentPartID(messageID, kind, payload.ordinal);
    if (!partID || delta.length === 0)
      return;
    deltaParts.add(partID);
    recordChars(messageID, partID, kind, delta.length, now);
    return;
  }
  if (type === "session.text.ended" || type === "session.reasoning.ended") {
    if (!isWatchedSession(payload.sessionID))
      return;
    const messageID = readString(payload.assistantMessageID);
    const kind = type === "session.reasoning.ended" ? "reasoning" : "text";
    const partID = fragmentPartID(messageID, kind, payload.ordinal);
    if (!partID)
      return;
    if (deltaParts.has(partID))
      return;
    const text = readString(payload.text);
    const previous = partChars.get(partID) ?? 0;
    if (text.length <= previous)
      return;
    recordChars(messageID, partID, kind, text.length - previous, now);
    return;
  }
  if (type === "session.tool.input.started") {
    if (!isWatchedSession(payload.sessionID))
      return;
    markActive(now);
    const mid = readString(payload.assistantMessageID);
    if (mid)
      stepFor(mid, now);
    return;
  }
  if (type === "session.tool.input.delta") {
    if (!isWatchedSession(payload.sessionID))
      return;
    const messageID = readString(payload.assistantMessageID);
    const delta = readString(payload.delta);
    if (delta.length === 0)
      return;
    markActive(now);
    const partID = toolPartID(messageID, readToolCallID(payload));
    deltaToolCalls.add(partID);
    recordChars(messageID, partID, "tool", delta.length, now);
    return;
  }
  if (type === "session.tool.input.ended") {
    if (!isWatchedSession(payload.sessionID))
      return;
    const messageID = readString(payload.assistantMessageID);
    const partID = toolPartID(messageID, readToolCallID(payload));
    if (deltaToolCalls.has(partID))
      return;
    const text = readString(payload.text) || readString(payload.input);
    const previous = partChars.get(partID) ?? 0;
    if (text.length <= previous)
      return;
    markActive(now);
    recordChars(messageID, partID, "tool", text.length - previous, now);
    return;
  }
  if (type === "session.tool.called") {
    if (!isWatchedSession(payload.sessionID))
      return;
    markActive(now);
    const id = readToolCallID(payload) || readString(payload.assistantMessageID);
    if (id) {
      activeToolIds.add(`tool:${id}`);
      if (toolStartAt === null && turnExecAt !== null)
        toolStartAt = now;
      const mid = readString(payload.assistantMessageID);
      const target = mid ? stepFor(mid, now) : latestOpenStepId() ? steps2.get(latestOpenStepId()) ?? null : null;
      pendingToolStep.set(`tool:${id}`, target ? target.id : "");
      if (target) {
        target.hadTool = true;
        target.toolOpen += 1;
        if (target.toolSince === null)
          target.toolSince = now;
      }
    }
    return;
  }
  if (type === "session.tool.success" || type === "session.tool.failed") {
    if (!isWatchedSession(payload.sessionID))
      return;
    markActive(now);
    const id = readToolCallID(payload) || readString(payload.assistantMessageID);
    if (id)
      activeToolIds.delete(`tool:${id}`);
    if (id) {
      const stepId = pendingToolStep.get(`tool:${id}`);
      pendingToolStep.delete(`tool:${id}`);
      const target = stepId ? steps2.get(stepId) : undefined;
      if (target) {
        target.toolOpen = Math.max(0, target.toolOpen - 1);
        if (target.toolOpen === 0)
          closeStepTool(target, now);
      }
    }
    noteTools(now);
    return;
  }
  if (type === "session.shell.started") {
    if (!isWatchedSession(payload.sessionID))
      return;
    markActive(now);
    const key = `shell:${readString(payload.id) || `at${now}`}`;
    activeToolIds.add(key);
    if (toolStartAt === null && turnExecAt !== null)
      toolStartAt = now;
    const openId = latestOpenStepId();
    const target = openId ? steps2.get(openId) ?? null : null;
    pendingToolStep.set(key, target ? target.id : "");
    if (target) {
      target.toolOpen += 1;
      if (target.toolSince === null)
        target.toolSince = now;
    }
    return;
  }
  if (type === "session.shell.ended") {
    if (!isWatchedSession(payload.sessionID))
      return;
    markActive(now);
    const id = readString(payload.id);
    const closeKey = (key) => {
      activeToolIds.delete(key);
      const stepId = pendingToolStep.get(key);
      pendingToolStep.delete(key);
      const target = stepId ? steps2.get(stepId) : undefined;
      if (target) {
        target.toolOpen = Math.max(0, target.toolOpen - 1);
        if (target.toolOpen === 0)
          closeStepTool(target, now);
      }
    };
    if (id)
      closeKey(`shell:${id}`);
    else
      activeToolIds.forEach((key) => {
        if (key.startsWith("shell:"))
          closeKey(key);
      });
    noteTools(now);
    return;
  }
  if (type === "session.step.started") {
    if (!isWatchedSession(payload.sessionID))
      return;
    markActive(now);
    const messageID = readString(payload.assistantMessageID);
    if (!messageID)
      return;
    const model = readString(payload.modelID) || readString(readRecord(payload.model)?.id);
    if (model)
      currentModel = model;
    const existing = steps2.get(messageID);
    if (existing && (existing.settled || existing.endAt !== null)) {
      steps2.delete(messageID);
      turnStepOrder = turnStepOrder.filter((id) => id !== messageID);
    }
    const serverCreated = readNumber(event.created) || now;
    const started = readNumber(payload.started);
    const startAt = started > 0 ? now - Math.max(0, serverCreated - started) : now;
    const step = stepFor(messageID, startAt);
    step.clockOffset = now - serverCreated;
    step.startAt = Math.min(step.startAt, startAt);
    step.startObserved = true;
    step.model = currentModel;
    step.provider = readString(readRecord(payload.model)?.providerID) || step.provider;
    return;
  }
  if (type === "session.step.first-token" || type === "session.step.streamed") {
    if (!isWatchedSession(payload.sessionID))
      return;
    markActive(now);
    const step = steps2.get(readString(payload.assistantMessageID));
    if (!step)
      return;
    const mark = stepMark(step, event, now);
    if (type === "session.step.first-token")
      step.firstTokenAt ??= mark;
    else
      step.streamedAt ??= mark;
    return;
  }
  if (type === "session.step.ended" || type === "session.step.failed") {
    if (!isWatchedSession(payload.sessionID))
      return;
    markActive(now);
    const tokens = readRecord(payload.tokens);
    if (!tokens) {
      return;
    }
    const messageID = readString(payload.assistantMessageID);
    const record = messageID ? steps2.get(messageID) : undefined;
    const list = record ? stepListValue(record, tokens) : null;
    if (record)
      record.list = list;
    recordCacheStep(readString(payload.sessionID), messageID || `step@${now}`, stepUsageFrom(tokens, readNumber(payload.cost), list), now);
    settleStep(messageID, readNumber(tokens.output), readNumber(tokens.reasoning), now);
    return;
  }
  if (type === "session.execution.started") {
    if (!isWatchedSession(payload.sessionID))
      return;
    const startedSession = readString(payload.sessionID);
    if (startedSession && !sessionParents.has(startedSession)) {
      noteBackgroundRoot(startedSession, now);
    }
    if (turnStepOrder.length > 0 || turnChars > 0) {
      finalizeTurn(now);
    }
    if (turnExecAt === null)
      turnExecAt = now;
    busy = true;
    return;
  }
  if (type === "session.execution.succeeded" || type === "session.execution.failed") {
    if (!isWatchedSession(payload.sessionID))
      return;
    busy = false;
    finalizeTurn(now);
    return;
  }
  if (type === "session.execution.interrupted") {
    if (!isWatchedSession(payload.sessionID))
      return;
    if (readString(payload.reason) === "shutdown")
      return;
    busy = false;
    finalizeTurn(now);
    return;
  }
  if (type === "permission.asked" || type === "permission.v2.asked") {
    if (!isWatchedSession(payload.sessionID))
      return;
    const requestId = readString(payload.id);
    if (requestId)
      pendingPermissions.add(requestId);
    noteAsk(now);
    return;
  }
  if (type === "permission.replied" || type === "permission.v2.replied") {
    if (!isWatchedSession(payload.sessionID))
      return;
    const requestId = readString(payload.requestID);
    if (requestId)
      pendingPermissions.delete(requestId);
    noteAsk(now);
    return;
  }
  if (type === "form.created") {
    const form = readRecord(payload.form);
    if (!form || !isWatchedSession(form.sessionID))
      return;
    const requestId = readString(form.id);
    if (requestId)
      pendingQuestions.add(requestId);
    noteAsk(now);
    return;
  }
  if (type === "form.replied" || type === "form.cancelled") {
    if (!isWatchedSession(payload.sessionID))
      return;
    const requestId = readString(payload.id);
    if (requestId)
      pendingQuestions.delete(requestId);
    noteAsk(now);
    return;
  }
  if (type === "question.asked" || type === "question.v2.asked") {
    if (!isWatchedSession(payload.sessionID))
      return;
    const requestId = readString(payload.id);
    if (requestId)
      pendingQuestions.add(requestId);
    noteAsk(now);
    return;
  }
  if (type === "question.replied" || type === "question.rejected" || type === "question.v2.replied" || type === "question.v2.rejected") {
    if (!isWatchedSession(payload.sessionID))
      return;
    const requestId = readString(payload.requestID);
    if (requestId)
      pendingQuestions.delete(requestId);
    noteAsk(now);
    return;
  }
  if (type === "session.status") {
    if (!isWatchedSession(payload.sessionID))
      return;
    const status = readRecord(payload.status);
    const nextBusy = status?.type === "busy" || status?.type === "retry";
    if (busy && !nextBusy)
      finalizeTurn(now);
    if (nextBusy && turnExecAt === null)
      turnExecAt = now;
    busy = nextBusy;
    return;
  }
  if (type === "session.idle") {
    if (!isWatchedSession(payload.sessionID))
      return;
    busy = false;
    finalizeTurn(now);
  }
};
var handleSseChunk = (chunk) => {
  const data = [];
  for (const line of chunk.split(`
`)) {
    if (!line.startsWith("data:"))
      continue;
    data.push(line.slice(5).trimStart());
  }
  if (data.length === 0)
    return;
  let parsed;
  try {
    parsed = JSON.parse(data.join(`
`));
  } catch {
    return;
  }
  if (!parsed || typeof parsed !== "object")
    return;
  const envelope = parsed;
  const event = envelope.payload && typeof envelope.payload === "object" ? envelope.payload : parsed;
  handleEvent(event, Date.now());
  meter.dispatch({ ...event, type: normType(readString(event.type)), data: event.data ?? event.properties });
};
var scheduleReconnect = (message, kind, delay = retryDelay) => {
  lastError = message;
  lastErrorKind = kind;
  connection = "error";
  if (streamLostAt === null)
    streamLostAt = Date.now();
  if (retryTimer)
    return;
  retryDelay = Math.min(RETRY_MAX_MS, Math.max(RETRY_BASE_MS, retryDelay * 2));
  retryTimer = setTimeout(() => {
    retryTimer = null;
    beginStream();
  }, delay);
  retryTimer.unref?.();
};
var fetchActiveSessions = async () => {
  if (!OPENCODE_URL)
    return null;
  try {
    const response = await fetch(`${OPENCODE_URL}/api/session/active`, {
      headers: opencodeHeaders("application/json"),
      signal: AbortSignal.timeout(3000),
      redirect: "manual"
    });
    const contentType = response.headers.get("content-type") ?? "";
    if (!response.ok || !contentType.includes("json")) {
      await response.body?.cancel().catch(() => {
        return;
      });
      return null;
    }
    const body = readRecord(await response.json());
    if (!body)
      return null;
    const statuses = readRecord(body.data) ?? body;
    const running = new Set;
    for (const [id, status] of Object.entries(statuses)) {
      if (status === null || status === undefined)
        continue;
      const record = readRecord(status);
      const kind = record ? readString(record.type) : "";
      if (kind && kind !== "running")
        continue;
      running.add(id);
    }
    return running;
  } catch {
    return null;
  }
};
var settleAfterCut = async (lostFor, lostAt) => {
  if (inSession)
    return;
  const inFlight = [...sessionStates.values()].filter((state) => state.busy || state.turnStartedAt !== null || state.activeToolIds.size > 0 || state.pendingPermissions.size > 0 || state.pendingQuestions.size > 0);
  if (inFlight.length === 0)
    return;
  const running = await fetchActiveSessions();
  if (running === null) {
    if (lostFor > RESUME_GAP_MS)
      resetInFlight();
    return;
  }
  for (const state of inFlight) {
    if (running.has(state.sessionId))
      continue;
    if (state.pendingPermissions.size > 0 || state.pendingQuestions.size > 0)
      continue;
    if (state.turnExecAt !== null && state.turnExecAt > lostAt)
      continue;
    enterSession(state.sessionId);
    if (state.turnStartedAt !== null)
      finalizeTurn(lostAt);
    clearTurn();
    busy = false;
    activeToolIds.clear();
    pendingToolStep.clear();
    pendingPermissions.clear();
    pendingQuestions.clear();
    waitStartAt = null;
    toolStartAt = null;
    leaveSession();
  }
};
var eventUrl = () => {
  const url = new URL(`${OPENCODE_URL}/api/event`);
  if (filterTypes)
    for (const type of EVENT_TYPES2)
      url.searchParams.append("types", type);
  return url.toString();
};
var startStream = async () => {
  if (retryTimer) {
    clearTimeout(retryTimer);
    retryTimer = null;
  }
  controller?.abort();
  const local = new AbortController;
  controller = local;
  if (!OPENCODE_URL) {
    lastError = null;
    lastErrorKind = "access";
    connection = "error";
    return;
  }
  if (connection !== "live")
    connection = "connecting";
  let response;
  try {
    response = await fetch(eventUrl(), {
      headers: opencodeHeaders("text/event-stream"),
      signal: local.signal,
      redirect: "manual"
    });
  } catch (error) {
    if (local.signal.aborted)
      return;
    scheduleReconnect(error instanceof Error ? error.message : String(error), "network");
    return;
  }
  if (response.status === 400 && filterTypes) {
    await response.body?.cancel().catch(() => {
      return;
    });
    filterTypes = false;
    scheduleReconnect("Event stream refused the type list", "http", 0);
    return;
  }
  if (response.status === 401 || response.status === 403) {
    await response.body?.cancel().catch(() => {
      return;
    });
    scheduleReconnect(`Event stream answered HTTP ${response.status}`, "access");
    return;
  }
  if (!response.ok || !response.body) {
    await response.body?.cancel().catch(() => {
      return;
    });
    scheduleReconnect(`Event stream answered HTTP ${response.status}`, "http");
    return;
  }
  const lostAt = streamLostAt ?? Date.now();
  const lostFor = streamLostAt === null ? 0 : Date.now() - lostAt;
  streamLostAt = null;
  if (lostFor > 0) {
    settleAfterCut(lostFor, lostAt).catch(() => {
      return;
    });
  }
  connection = "live";
  lastError = null;
  lastErrorKind = null;
  retryDelay = RETRY_BASE_MS;
  let healthy = false;
  try {
    const decoder = new TextDecoder;
    const reader = response.body.getReader();
    let buffer = "";
    while (!local.signal.aborted) {
      const { value, done } = await reader.read();
      if (done)
        break;
      healthy = true;
      buffer += decoder.decode(value, { stream: true });
      let boundary = buffer.indexOf(`

`);
      while (boundary !== -1) {
        const chunk = buffer.slice(0, boundary);
        buffer = buffer.slice(boundary + 2);
        handleSseChunk(chunk);
        boundary = buffer.indexOf(`

`);
      }
    }
  } catch (error) {
    if (local.signal.aborted)
      return;
    scheduleReconnect(error instanceof Error ? error.message : String(error), "closed", healthy ? 0 : retryDelay);
    return;
  }
  if (local.signal.aborted)
    return;
  scheduleReconnect("Event stream closed", "closed", healthy ? 0 : retryDelay);
};
var beginStream = () => {
  startStream().catch((error) => {
    scheduleReconnect(error instanceof Error ? error.message : String(error), "network");
  });
};
var ensureStream = () => {
  if (controller !== null || retryTimer !== null)
    return;
  beginStream();
};
var stopStream = () => {
  if (retryTimer) {
    clearTimeout(retryTimer);
    retryTimer = null;
  }
  controller?.abort();
  controller = null;
  connection = "idle";
};
var computeLive = (now) => {
  if (activeSessionId) {
    const newest = activeSession.turnStepOrder[activeSession.turnStepOrder.length - 1];
    const step = newest ? activeSession.steps.get(newest) : null;
    if (step && step.endAt === null) {
      const live = liveRateFor([activeSessionId], step.model, now);
      if (live)
        return live.tps;
    }
  }
  const from = now - WINDOW_MS2;
  let chars = 0;
  let oldest = now;
  for (const sample of samples) {
    if (sample.at < from)
      continue;
    chars += sample.chars;
    if (sample.at < oldest)
      oldest = sample.at;
  }
  if (chars === 0)
    return 0;
  const spanMs = Math.max(1, Math.min(WINDOW_MS2, now - oldest));
  return Math.min(estimateTokens(chars) / (spanMs / 1000), MAX_PLAUSIBLE_TOKENS_PER_SECOND);
};
var computeCurve = (now) => {
  const width = CURVE_WINDOW_MS / CURVE_BUCKETS;
  const newest = Math.floor(now / width) * width;
  const oldest = newest - CURVE_WINDOW_MS;
  pruneSamples(oldest);
  const buckets = new Array(CURVE_BUCKETS).fill(0);
  const said = new Array(CURVE_BUCKETS).fill(0);
  const marked = new Array(CURVE_BUCKETS).fill(false);
  for (const sample of samples) {
    if (sample.at < oldest || sample.at >= newest)
      continue;
    const b = Math.min(CURVE_BUCKETS - 1, Math.floor((sample.at - oldest) / width));
    buckets[b] += sample.chars;
    if (sample.kind === "prefill" || sample.kind === "tree")
      marked[b] = true;
    if (sample.tps > 0)
      said[b] = sample.tps;
  }
  const values = [];
  for (let b = 0;b < CURVE_BUCKETS; b += 1) {
    values.push(buckets[b] === 0 && !marked[b] ? 0 : said[b]);
  }
  return { values, startAt: oldest, stepMs: width };
};
var applyWatch = (next, now) => {
  watch = next;
  leases.set(next.sessionId ?? "", now + LEASE_MS);
  if (next.sessionId) {
    watched.add(next.sessionId);
    const state = trackSession(next.sessionId);
    if (next.model)
      state.chatModel = next.model;
  }
  ensureStream();
};
var LEASE_MS = 12000;
var PUSH_EVERY_MS = 250;
var PUSH_KEEPALIVE_MS = 2000;
var PUSH_SESSIONS_MAX = 6;
var leases = new Map;
var lastPushed = new Map;
var pushing = true;
var VOLATILE = new Set(["curveAt", "at", "observedAt"]);
var signature = (body) => {
  const quiet = Array.isArray(body.curve) && body.curve.every((value) => value <= 0.05);
  return JSON.stringify(body, (key, value) => VOLATILE.has(key) || quiet && key === "curveStart" ? undefined : value);
};
var claimInBackground = (now) => {
  if (inSession)
    return;
  claimPrefills(now);
  for (const [id, state] of sessionStates) {
    const newest = state.steps.get(state.turnStepOrder[state.turnStepOrder.length - 1] ?? "");
    if (!newest || newest.engine || !engineModels.has(newest.model))
      continue;
    if (newest.endAt !== null && now - newest.endAt > ENGINE_CLAIM_MS)
      continue;
    enterSession(id);
    try {
      claimEngineFigures(now);
    } finally {
      leaveSession();
    }
  }
};
var pushTick = () => {
  const now = Date.now();
  claimInBackground(now);
  capSessionParents();
  for (const [key, until] of leases) {
    if (until <= now) {
      leases.delete(key);
      lastPushed.delete(key);
    }
  }
  if (leases.size === 0)
    return;
  noteDemand(now);
  if (!pushing)
    return;
  const due = [...leases.keys()].sort((a, b) => (lastPushed.get(a)?.at ?? 0) - (lastPushed.get(b)?.at ?? 0) || (a < b ? -1 : 1));
  let sent = 0;
  for (const key of due) {
    if (sent >= PUSH_SESSIONS_MAX)
      break;
    const body = rateBody(key || null, now);
    const sig = signature(body);
    const previous = lastPushed.get(key);
    if (previous && previous.sig === sig && now - previous.at < PUSH_KEEPALIVE_MS)
      continue;
    sent += 1;
    lastPushed.set(key, { sig, at: now });
    serviceHost.emit("rate", { session: key || null, rate: body }).catch((error) => {
      if (error?.code === "HOST_UNAVAILABLE")
        pushing = false;
      lastPushed.delete(key);
    });
  }
};
var pushTimer = setInterval(pushTick, PUSH_EVERY_MS);
pushTimer.unref?.();
var json = (res, status, body) => {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(body));
};
var readJsonBody = (req) => new Promise((resolve, reject) => {
  let body = "";
  req.on("data", (chunk) => {
    body += chunk;
    if (body.length > 64000) {
      reject(new Error("Request body too large"));
      req.destroy();
    }
  });
  req.on("end", () => {
    if (!body.trim()) {
      resolve(null);
      return;
    }
    try {
      resolve(JSON.parse(body));
    } catch {
      reject(new Error("Request body is not valid JSON"));
    }
  });
  req.on("error", reject);
});
var noteBackgroundRoot = (sessionId, now) => {
  activeRoots.delete(sessionId);
  activeRoots.set(sessionId, now);
  while (activeRoots.size > BACKGROUND_ROOT_CAP) {
    const oldest = activeRoots.keys().next();
    if (oldest.done)
      break;
    activeRoots.delete(oldest.value);
  }
};
var SESSION_EVENT_TYPES = new Set([
  "turn-finished",
  "turn-failed",
  "permission-asked",
  "question-asked",
  "turn-started",
  "session-created",
  "session-archived",
  "session-deleted"
]);
var handleSessionEvent = (body) => {
  const request = readRecord(body);
  if (!request || request.v !== 1)
    return false;
  const event = readRecord(request.event);
  if (!event)
    return false;
  const type = readString(event.type);
  if (!SESSION_EVENT_TYPES.has(type))
    return false;
  const session = readRecord(event.session);
  const sessionId = session ? readString(session.id) : "";
  const parentId = session ? readString(session.parentId) : "";
  if (!sessionId)
    return false;
  const now = Date.now();
  if (type === "session-created") {
    if (parentId)
      sessionParents.set(sessionId, parentId);
    else
      sessionParents.delete(sessionId);
  }
  if (type === "turn-started" && !parentId)
    noteBackgroundRoot(sessionId, now);
  if (type === "turn-started" || type === "turn-finished") {
    if (parentId)
      sessionParents.set(sessionId, parentId);
    if (watchedRootsFor(sessionId).length > 0)
      trackSession(sessionId);
    ensureStream();
  }
  if (type === "turn-finished")
    flushPersist();
  return true;
};
var chatModelReading = (session) => {
  const route = session ? meter.modelFor(session) : null;
  const id = chatModel || (currentModel !== "*" ? currentModel : route?.model);
  if (!id)
    return null;
  const slash = chatModel ? chatModel.indexOf("/") : -1;
  const provider = slash > 0 ? id.slice(0, slash) : steps2.get(turnStepOrder.at(-1) ?? "")?.provider || (route && route.model === id ? route.provider : null);
  return { id, name: modelDisplayName(id), local: isLocalStep(provider, id.slice(slash + 1), engineModels) };
};
var currentReading = (now) => {
  const newest = steps2.get(turnStepOrder[turnStepOrder.length - 1] ?? "");
  let stepEndedAt = null;
  for (let i = turnStepOrder.length - 1;i >= 0; i -= 1) {
    const ended = steps2.get(turnStepOrder[i])?.endAt;
    if (ended !== null && ended !== undefined) {
      stepEndedAt = ended;
      break;
    }
  }
  let progress = null;
  for (const track of activeSession.prefills.values()) {
    if (!progress || track.at > progress.observedAt) {
      progress = { total: track.total, cache: track.cache, processed: track.processed, timeMs: track.timeMs, observedAt: track.at };
    }
  }
  return readingWindow({
    now,
    busy,
    toolActive: toolActive(),
    waiting: waitingKind() !== null,
    step: newest ?? null,
    lastCharAt: turnLastCharAt,
    stepEndedAt,
    turnExecAt,
    turnStartedAt,
    progress
  });
};
var rateBody = (requested, now) => {
  if (requested !== null)
    enterSession(requested);
  else
    loadState(blankSession);
  try {
    claimEngineFigures(now);
    claimPrefills(now);
    const curve = computeCurve(now);
    return {
      connection,
      error: lastError,
      errorKind: lastErrorKind,
      sessionId: requested !== null && watched.has(requested) ? requested : null,
      busy,
      waiting: waitingKind(),
      toolActive: toolActive(),
      live: { tps: computeLive(now) },
      running: busy || turnStepOrder.length > 0 ? headlineFigure(now) : null,
      tree: requested ? treeReading(requested, now) : null,
      curve: curve.values,
      curveStart: curve.startAt,
      curveStep: curve.stepMs,
      curveAt: now,
      turn: {
        active: turnStartedAt !== null,
        ttftMs: liveTtftMs()
      },
      lastTurn,
      cache: cacheWire(cache),
      gauge: { ...gaugeWire(sessionIdsFor(requested), now), chatModel: chatModelReading(requested), reading: currentReading(now) }
    };
  } finally {
    leaveSession();
  }
};
var meter = createMeter({
  base: OPENCODE_URL,
  token,
  liveRateFor,
  dataDir: process.env.OPENCHAMBER_SERVICE_DATA_DIR ?? null,
  graphKey: (id) => `ses_${timelineKey(id)}`
});
var meterState = async (session, url) => {
  noteBackgroundRoot(session, Date.now());
  const state = trackSession(session);
  const model = url.searchParams.get("model");
  if (model !== null && model.length <= MODEL_NAME_MAX)
    state.chatModel = model || null;
  noteDemand(Date.now());
  const body = await meter.read(session, url.searchParams.get("surface") === "status", url.searchParams.get("steps"), url.searchParams.get("window"), state.chatModel ?? "");
  if (!("live" in body))
    return body;
  const now = Date.now();
  const last = body.live?.lastStep;
  let engineTps = null;
  if (last?.id && sessionStates.has(last.sub ?? session)) {
    enterSession(last.sub ?? session);
    try {
      claimEngineFigures(now);
      const saved = lastTurn?.lastStep;
      engineTps = steps2.get(last.id)?.engine?.tps ?? (saved?.source === "engine" && saved.key === timelineKey(last.id) ? saved.tps : null);
    } finally {
      leaveSession();
    }
  }
  enterSession(session);
  try {
    claimEngineFigures(now);
    claimPrefills(now);
    const members = sessionIdsFor(session);
    const seconds = new Set;
    for (const id of members) {
      const reading = timelines.get(timelineKey(id))?.reading;
      if (reading)
        for (const second of reading)
          seconds.add(second);
    }
    const bands = [];
    for (const second of [...seconds].sort((a, b) => a - b)) {
      const start = second * 1000;
      const last = bands.at(-1);
      if (last && last[1] === start)
        last[1] = start + 1000;
      else
        bands.push([start, start + 1000]);
    }
    return {
      ...body,
      gauge: {
        ...gaugeWire(members, now),
        chatModel: chatModelReading(session),
        reading: body.live.thinkingSince || body.live.writing ? null : currentReading(now),
        lastTurn,
        lastStepLocal: Boolean(last && isLocalStep(last.provider, last.model, engineModels)),
        engineTps,
        bands
      },
      stream: { state: connection === "live" ? "open" : connection === "error" ? "retrying" : connection, error: lastError }
    };
  } finally {
    leaveSession();
  }
};
var server = http.createServer((req, res) => {
  if (req.headers.authorization !== `Bearer ${token}`) {
    json(res, 401, { error: "unauthorized" });
    return;
  }
  const url = new URL(req.url ?? "/", "http://127.0.0.1");
  if (url.pathname === "/state") {
    if (req.method !== "GET")
      return json(res, 405, { ok: false, error: "GET required" });
    const session = url.searchParams.get("session") ?? "";
    if (!/^ses[\w-]{1,120}$/.test(session))
      return json(res, 400, { ok: false, error: "session is required" });
    meterState(session, url).then((body) => json(res, 200, body)).catch(() => {
      if (!res.destroyed && !res.writableEnded)
        json(res, 500, { ok: false, error: "Unable to read this session" });
    });
    return;
  }
  if (url.pathname === "/health") {
    json(res, 200, { ok: true, pid: process.pid });
    return;
  }
  if (url.pathname === "/watch" && req.method === "POST") {
    readJsonBody(req).then((raw) => {
      const body = raw && typeof raw === "object" ? raw : {};
      if (typeof body.sessionId === "string" && body.sessionId.trim().length > SESSION_ID_MAX) {
        json(res, 400, { error: "session id too long" });
        return;
      }
      const sessionId = typeof body.sessionId === "string" && body.sessionId.trim() ? body.sessionId.trim() : null;
      const model = typeof body.model === "string" && body.model.trim() && body.model.trim().length <= MODEL_NAME_MAX ? body.model.trim() : null;
      applyWatch({ sessionId, model }, Date.now());
      json(res, 200, { ok: true, connection, sessionId, push: pushing });
    }).catch((error) => {
      json(res, 400, { error: error instanceof Error ? error.message : "Invalid request" });
    });
    return;
  }
  if (url.pathname === "/session-events" && req.method === "POST") {
    readJsonBody(req).then((body) => {
      if (!handleSessionEvent(body)) {
        json(res, 400, { ok: false, error: "unsupported session event" });
        return;
      }
      json(res, 200, { ok: true });
    }).catch((error) => {
      json(res, 400, { ok: false, error: error instanceof Error ? error.message : "bad body" });
    });
    return;
  }
  if (url.pathname === "/rate") {
    const now = Date.now();
    noteDemand(now);
    const requested = readString(url.searchParams.get("sessionId")) || watch?.sessionId || null;
    json(res, 200, rateBody(requested, now));
    return;
  }
  if (url.pathname === "/timeline") {
    const now = Date.now();
    const requested = readString(url.searchParams.get("sessionId")) || watch?.sessionId || null;
    const windowRaw = Number(url.searchParams.get("window"));
    const windowSec = Number.isFinite(windowRaw) ? Math.min(TIMELINE_SPAN_MS / 1000, Math.max(30, Math.round(windowRaw))) : 30;
    const untilRaw = Number(url.searchParams.get("until"));
    const until = Number.isFinite(untilRaw) && untilRaw > 0 ? Math.min(untilRaw, now) : now;
    const slice = timelineSlice(requested, windowSec, until);
    json(res, 200, {
      sessionId: requested,
      window: windowSec,
      stepMs: TIMELINE_STEP_MS,
      until,
      startAt: slice.startAt,
      at: slice.at,
      rates: slice.rates,
      firstAt: slice.firstAt,
      lastAt: slice.lastAt
    });
    return;
  }
  json(res, 404, { error: "not-found" });
});
readPersisted();
readPersistedTimelines();
server.listen(port, "127.0.0.1", () => {
  ensureStream();
  meter.discoverRunning();
});
var shutdown = () => {
  flushPersist();
  flushTimelines();
  stopStream();
  Promise.all([meter.stop(), new Promise((done) => server.close(() => done()))]).then(() => process.exit(0), () => process.exit(1));
  setTimeout(() => process.exit(0), 1500).unref();
};
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
var OWN_FILE_SETTLE_MS = 2000;
var OWN_FILE_POLL_MS = 500;
var ownFile = process.argv[1];
if (ownFile) {
  let leaving = null;
  fs2.watchFile(ownFile, { interval: OWN_FILE_POLL_MS, persistent: false }, (now, before) => {
    if (now.mtimeMs === 0 || now.mtimeMs === before.mtimeMs && now.size === before.size)
      return;
    if (leaving)
      clearTimeout(leaving);
    leaving = setTimeout(shutdown, OWN_FILE_SETTLE_MS);
  });
}
