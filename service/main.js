// service/main.ts
import http from "node:http";
import fs2 from "node:fs";
import os2 from "node:os";
import path2 from "node:path";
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
    needsConfiguration: (message) => call("status.set", { needsConfiguration: message }),
    setMark: (target, mark) => call("marks.set", { target, mark })
  };
};
// node_modules/@openchamber/sdk/dist/file-editor.js
var patternExpressions = new Map;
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
  "UNSUPPORTED"
];
var SERVICE_STATUS_VALUES = ["stopped", "starting", "ready", "failed"];
var hostRequestErrorCodeSet = new Set(HOST_REQUEST_ERROR_CODES);
var serviceStatusSet = new Set(SERVICE_STATUS_VALUES);
var fileStatKindSet = new Set(GUEST_FILE_STAT_KINDS);
var HOST_PUSH_TYPES = new Set([
  "workspace",
  "shells",
  "ready",
  "directory",
  "session",
  "connection",
  "settings",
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
var parseVmStat = (text) => {
  const pageSize = Number(/^Mach Virtual Memory Statistics: \(page size of (\d{1,6}) bytes\)$/m.exec(text)?.[1]);
  if (!(Number.isSafeInteger(pageSize) && pageSize >= 1024 && pageSize <= 65536))
    return null;
  const pages = (label) => {
    const match = new RegExp(`^${label}:[ ]+(\\d{1,16})\\.$`, "m").exec(text);
    return match ? Number(match[1]) : null;
  };
  const anonymous = pages("Anonymous pages");
  const purgeable = pages("Pages purgeable") ?? 0;
  const wired = pages("Pages wired down");
  const compressed = pages("Pages occupied by compressor");
  if (anonymous === null || wired === null || compressed === null)
    return null;
  return (Math.max(0, anonymous - purgeable) + wired + compressed) * pageSize;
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
    mac = { ...parsed, totalBytes: parsed.totalBytes ?? os.totalmem(), usedBytes: parseVmStat(vm), at: Date.now() };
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
var READS_CAP = 64;
var noteRead = (entry) => {
  const key = `${entry.sessionKey}:${entry.kind}`;
  const record = reads.get(key);
  if (!record) {
    if (reads.size >= READS_CAP)
      reads.delete(reads.keys().next().value);
    reads.set(key, { doneMs: 0, curMs: entry.timeMs, skipMs: 0, processed: entry.processed, total: entry.total, at: entry.observedAt });
    return;
  }
  if (entry.observedAt <= record.at)
    return;
  if (entry.total !== record.total || entry.processed < record.processed || entry.timeMs < record.curMs) {
    record.doneMs += Math.max(0, record.curMs - record.skipMs);
    record.skipMs = 0;
    record.curMs = entry.timeMs;
  } else {
    record.curMs = Math.max(record.curMs, entry.timeMs);
  }
  record.processed = entry.processed;
  record.total = entry.total;
  record.at = entry.observedAt;
};
var takeReadMs = (sessionIds) => {
  let sum = 0;
  for (const id of sessionIds) {
    const prefix = `${sessionKey(id)}:`;
    for (const [key, record] of reads) {
      if (!key.startsWith(prefix))
        continue;
      sum += record.doneMs + Math.max(0, record.curMs - record.skipMs);
      record.doneMs = 0;
      record.skipMs = record.curMs;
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
      const modelKey = typeof e.modelKey === "string" ? e.modelKey : null;
      out.push({ id: e.requestID, sessionKey: e.sessionKey, modelKey, tokens, tps, endedAt: e.endedAtMs });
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
  const quant = colon > 0 ? trimmed.slice(colon + 1) : "";
  const base = (colon > 0 ? trimmed.slice(0, colon) : trimmed).replace(/-GGUF$/i, "");
  const slash = base.indexOf("/");
  const name = slash > 0 && !base.slice(slash + 1).includes("/") ? base.slice(slash + 1) : base;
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
    names = fs.readdirSync(dir).filter((name) => name.startsWith("serve-") && name.endsWith(".json")).slice(0, 16);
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
    if (!status)
      continue;
    if (status.pid !== record.pid || status.port !== record.port)
      continue;
    found.push(status);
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

// shared/price-book.ts
var PRICES = {
  "anthropic/claude-sonnet-5-5": [2, 10, 0.1, 2.5],
  "anthropic/claude-opus-5": [5, 25, 0.5, 6.25],
  "anthropic/claude-opus-4-8": [5, 25, 0.5, 6.25],
  "anthropic/claude-fable-5": [10, 50, 1, 12.5],
  "anthropic/claude-opus-4-5-20251101": [5, 25, 0.5, 6.25],
  "anthropic/claude-opus-4-6": [5, 25, 0.5, 6.25],
  "anthropic/claude-opus-5-5": [4, 20, 0.2, 5],
  "anthropic/claude-haiku-4-5-20251001": [1, 5, 0.1, 1.25],
  "anthropic/claude-sonnet-4-6": [3, 15, 0.3, 3.75],
  "anthropic/claude-fable-5-1": [10, 50, 0.25, 12.5],
  "anthropic/claude-opus-4-5": [5, 25, 0.5, 6.25],
  "anthropic/claude-opus-4-7": [5, 25, 0.5, 6.25],
  "anthropic/claude-haiku-4-5": [1, 5, 0.1, 1.25],
  "anthropic/claude-sonnet-5": [2, 10, 0.2, 2.5],
  "anthropic/claude-haiku-5-5": [0.1, 0.5, 0.01, 0.125],
  "anthropic/claude-fable-5-2": [8, 40, 0.2, 10],
  "openai/gpt-4o-2024-08-06": [2.5, 10, 1.25, null],
  "openai/gpt-5-pro": [15, 120, null, null],
  "openai/gpt-6.2-astra": [8, 40, 0.4, 10],
  "openai/gpt-5.5": [5, 30, 0.5, null],
  "openai/gpt-6-astra-healthcare": [10, 50, 1, null],
  "openai/gpt-6.2-sol": [2, 10, 0.1, 2.5],
  "openai/gpt-image-1.5": [5, 10, 1.25, null],
  "openai/gpt-6.2-astra-healthcare": [8, 40, 0.4, 10],
  "openai/gpt-4o": [2.5, 10, 1.25, null],
  "openai/chatgpt-image-latest": [5, 10, 1.25, null],
  "openai/gpt-5.6-luna": [0.2, 1.2, 0.02, 0.25],
  "openai/text-embedding-3-small": [0.02, 0, null, null],
  "openai/text-embedding-ada-002": [0.1, 0, null, null],
  "openai/o3": [2, 8, 0.5, null],
  "openai/gpt-5.4-pro": [30, 180, null, null],
  "openai/gpt-5.3-codex": [1.75, 14, 0.175, null],
  "openai/gpt-daybreak-red-latest": [12.5, 75, 1.25, 15.625],
  "openai/gpt-6.1-sol-healthcare": [2, 10, 0.1, null],
  "openai/gpt-5-nano": [0.05, 0.4, 0.005, null],
  "openai/gpt-6.1-terra": [1, 5, 0.05, 1.25],
  "openai/gpt-6-astra": [10, 50, 1, 12.5],
  "openai/gpt-5-mini": [0.25, 2, 0.025, null],
  "openai/gpt-4.1-mini": [0.4, 1.6, 0.1, null],
  "openai/gpt-6-luna": [0.1, 0.5, 0.01, 0.125],
  "openai/gpt-5.4-mini": [0.75, 4.5, 0.075, null],
  "openai/gpt-daybreak-blue-latest": [5, 30, 0.5, 6.25],
  "openai/gpt-5.2": [1.75, 14, 0.175, null],
  "openai/gpt-4o-mini": [0.15, 0.6, 0.075, null],
  "openai/text-embedding-3-large": [0.13, 0, null, null],
  "openai/gpt-4.1": [2, 8, 0.5, null],
  "openai/gpt-5.6-terra": [2, 12, 0.2, 2.5],
  "openai/gpt-6-sol": [2, 10, 0.2, 2.5],
  "openai/gpt-5.2-pro": [21, 168, null, null],
  "openai/gpt-5.4-nano": [0.2, 1.25, 0.02, null],
  "openai/gpt-5.6-sol": [5, 30, 0.5, 6.25],
  "openai/o3-pro": [20, 80, null, null],
  "openai/gpt-5.5-pro": [30, 180, null, null],
  "openai/gpt-5": [1.25, 10, 0.125, null],
  "openai/gpt-5.4": [2.5, 15, 0.25, null],
  "openai/gpt-6.1-sol": [2, 10, 0.1, 2.5],
  "openai/gpt-5.6": [5, 30, 0.5, 6.25],
  "openai/gpt-4o-2024-11-20": [2.5, 10, 1.25, null],
  "openai/gpt-6.2-sol-healthcare": [2, 10, 0.1, 2.5],
  "openai/gpt-5.1": [1.25, 10, 0.125, null],
  "google/gemini-2.5-flash": [0.3, 2.5, 0.03, null],
  "google/deep-research-preview-04-2026": [2, 12, 0.2, null],
  "google/gemini-3.7-flash": [0.75, 3.75, 0.075, null],
  "google/gemini-3.1-flash-lite-image": [0.25, 1.5, null, null],
  "google/gemini-3.1-flash-lite": [0.25, 1.5, 0.025, null],
  "google/gemini-2.5-pro": [0.75, 3.75, 0.075, null],
  "google/gemini-3.1-pro-preview": [2, 12, 0.2, null],
  "google/gemini-3.1-flash-image": [0.5, 3, null, null],
  "google/gemini-3.5-flash": [1.5, 9, 0.15, null],
  "google/gemini-3.1-flash-tts-preview": [1, 20, null, null],
  "google/gemini-2.5-flash-lite": [0.1, 0.4, 0.01, null],
  "google/gemini-2.5-flash-preview-tts": [0.5, 10, null, null],
  "google/gemini-4-neon": [3, 15, 0.15, null],
  "google/gemini-2.5-pro-preview-tts": [1, 20, null, null],
  "google/gemma-4-31b-it": [0, 0, null, null],
  "google/gemini-3.5-flash-lite": [0.3, 2.5, 0.03, null],
  "google/gemini-4-hydrogen": [1.5, 7.5, 0.075, null],
  "google/gemini-flash-latest": [0.75, 3.75, 0.075, null],
  "google/gemini-3-pro-image": [2, 12, null, null],
  "google/gemini-3-flash-preview": [0.5, 3, 0.05, null],
  "google/gemini-3.1-pro-preview-customtools": [2, 12, 0.2, null],
  "google/gemini-3.8-flash": [0.75, 3.75, 0.075, null],
  "google/gemini-3.6-flash": [0.75, 3.75, 0.075, null],
  "google/gemma-4-26b-a4b-it": [0, 0, null, null],
  "google/gemini-4-carbon": [4, 20, 0.2, null],
  "google/deep-research-max-preview-04-2026": [2, 12, 0.2, null],
  "google/gemini-3.1-flash-live-preview": [0.75, 4.5, null, null],
  "google/gemini-2.5-flash-image": [0.3, 2.5, null, null],
  "google/gemini-embedding-001": [0.15, 0, null, null],
  "google/gemini-pro-latest": [2, 12, 0.2, null],
  "google/gemini-embedding-2": [0.2, 0, null, null],
  "google/gemini-4-argon": [4, 20, 0.2, null],
  "google/gemini-3.5-live-translate-preview": [3.5, 21, null, null],
  "google/gemini-flash-lite-latest": [0.3, 2.5, 0.03, null],
  "deepseek/deepseek-v4-pro": [0.66, 1.98, 0.022, null],
  "deepseek/deepseek-flash": [0.15, 0.6, 0.003, null],
  "deepseek/deepseek-v4-flash": [0.15, 0.6, 0.003, null],
  "deepseek/deepseek-v4-flash-vision-exp": [0.15, 0.6, 0.003, null],
  "minimax/MiniMax-M2.1": [0.3, 1.2, 0.03, 0.375],
  "minimax/MiniMax-M3": [0.3, 1.2, 0.06, null],
  "minimax/MiniMax-M2.5-highspeed": [0.6, 2.4, 0.03, 0.375],
  "minimax/MiniMax-M2": [0.3, 1.2, null, null],
  "minimax/MiniMax-M2.5": [0.3, 1.2, 0.03, 0.375],
  "minimax/MiniMax-M2.7-highspeed": [0.6, 2.4, 0.06, 0.375],
  "minimax/MiniMax-M2.7": [0.3, 1.2, 0.06, 0.375],
  "minimax/MiniMax-M3.1-Flash": [0.15, 0.6, 0.015, null],
  "minimax-cn/MiniMax-M2.1": [0.3137, 1.2549, 0.0314, 0.3922],
  "minimax-cn/MiniMax-M3": [0.3137, 1.2549, 0.0627, null],
  "minimax-cn/MiniMax-M2.5-highspeed": [0.6275, 2.5098, 0.0314, 0.3922],
  "minimax-cn/MiniMax-M2": [0.3137, 1.2549, 0.0314, 0.3922],
  "minimax-cn/MiniMax-M2.5": [0.3137, 1.2549, 0.0314, 0.3922],
  "minimax-cn/MiniMax-M2.7-highspeed": [0.6275, 2.5098, 0.0627, 0.3922],
  "minimax-cn/MiniMax-M2.7": [0.3137, 1.2549, 0.0627, 0.3922],
  "minimax-cn/MiniMax-M3.1-Flash": [0.1494, 0.5976, 0.0149, null],
  "moonshotai/kimi-k3.1-pro-highspeed": [4, 20, 0.2, 4],
  "moonshotai/kimi-k2.6": [0.95, 4, 0.16, null],
  "moonshotai/kimi-k2.7-code-highspeed": [1.9, 8, 0.38, null],
  "moonshotai/kimi-k3.1-pro": [2, 10, 0.2, 2],
  "moonshotai/kimi-k3": [3, 15, 0.3, 3],
  "moonshotai/kimi-k2.7-code": [0.95, 4, 0.19, null],
  "moonshotai-cn/kimi-k3.1-pro-highspeed": [3.8874, 20.3342, 0.1944, 3.8874],
  "moonshotai-cn/kimi-k2.6": [0.9711, 4.0337, 0.1643, null],
  "moonshotai-cn/kimi-k2.7-code-highspeed": [1.9421, 8.0673, 0.3884, null],
  "moonshotai-cn/kimi-k3.1-pro": [1.9437, 10.1671, 0.1944, 1.9437],
  "moonshotai-cn/kimi-k3": [2.9879, 14.9395, 0.2988, 2.9879],
  "moonshotai-cn/kimi-k2.7-code": [0.9711, 4.0337, 0.1942, null],
  "alibaba/qwen-mt-lite": [0.12, 0.36, null, null],
  "alibaba/glm-5.3-prime": [2.8, 8.8, 0.56, null],
  "alibaba/qwen3.5-omni-flash": [0.4, 2.2, null, null],
  "alibaba/qwen3.7-max": [2.5, 7.5, 0.5, 3.125],
  "alibaba/qwen3.7-flash": [0.03, 0.13, 0.006, 0.0375],
  "alibaba/qwen3.5-omni-plus": [1.4, 8.3, null, null],
  "alibaba/qwen-mt-flash": [0.16, 0.49, null, null],
  "alibaba/qwen4-max": [1.5, 4.5, 0.075, 1.875],
  "alibaba/qwen-mt-plus": [2.46, 7.37, null, null],
  "alibaba/qwen-plus-character": [0.5, 1.4, 0.1, null],
  "alibaba/qwen3-omni-flash": [0.43, 1.66, null, null],
  "alibaba/qwen-vl-ocr": [0.07, 0.16, null, null],
  "alibaba/qwen3.8-max": [2, 6, 0.25, 2.5],
  "alibaba/qwen3-vl-30b-a3b": [0.2, 0.8, null, null],
  "alibaba/qwen3.5-plus": [0.4, 2.4, null, 0.5],
  "alibaba/qwen3.7-plus": [0.4, 1.6, 0.08, 0.5],
  "alibaba/qwen3.5-122b-a10b": [0.4, 3.2, null, null],
  "alibaba/qwen3.6-35b-a3b": [0.375, 2.25, null, null],
  "alibaba/kimi-k3.1-pro-prime": [4, 20, 0.2, null],
  "alibaba/qwen3.5-flash": [0.1, 0.4, 0.01, 0.125],
  "alibaba/qwen3-coder-flash": [0.3, 1.5, 0.06, 0.375],
  "alibaba/kimi-k3.1-pro": [2, 10, 0.2, null],
  "alibaba/qwen3.6-flash": [0.25, 1.5, 0.025, 0.3125],
  "alibaba/qwen3.6-plus": [0.5, 3, 0.05, 0.625],
  "alibaba/qwen-flash": [0.05, 0.4, 0.01, 0.0625],
  "alibaba/qwen-max": [1.6, 6.4, 0.32, null],
  "alibaba/qwen3.8-omni-flash": [0.15, 0.47, 0.016, null],
  "alibaba/qwen3-vl-plus": [0.2, 1.6, 0.04, 0.25],
  "alibaba/kimi-k3": [3, 15, 0.3, null],
  "alibaba/qwen3.5-35b-a3b": [0.25, 2, null, null],
  "alibaba/qwen-plus": [0.4, 1.2, 0.08, 0.5],
  "alibaba/qwen3.5-27b": [0.3, 2.4, null, null],
  "alibaba/glm-5.2": [1.4, 4.4, 0.28, 0],
  "alibaba/qwen-flash-character": [0.05, 0.4, 0.01, null],
  "alibaba/qwen3.8-flash": [0.15, 0.47, 0.016, 0.2],
  "alibaba/deepseek-v4-flash-0731": [0.44, 1.32, 0.044, null],
  "alibaba/qwen3.5-397b-a17b": [0.6, 3.6, null, null],
  "alibaba/qwen3.6-27b": [0.6, 3.6, null, null],
  "alibaba/qwen-plus-character-ja": [0.5, 1.4, 0.1, null],
  "alibaba/ZHIPU/GLM-5.3": [1.4, 4.4, 0.26, null],
  "alibaba/ZHIPU/GLM-5.2": [1.4, 4.4, 0.26, null],
  "alibaba/mindlab/macaron-v1.1-venti": [1.19, 3.74, 0.22, 0.22],
  "alibaba/mindlab/macaron-v1.1-coding-venti": [1.19, 3.74, 0.22, 0.22],
  "alibaba/mindlab/macaron-v1.1-venti-pro": [2, 10, 0.1, 0.1],
  "alibaba/mindlab/macaron-v1-tall": [0.45, 2.6, 0.08, 0.08],
  "alibaba/kimi/kimi-k3": [3, 15, 0.3, null],
  "alibaba-cn/deepseek-v4-pro": [1.65, 3.301, null, null],
  "alibaba-cn/glm-5.3-prime": [2.395461, 8.384113, null, null],
  "alibaba-cn/qwen-deep-research": [7.742, 23.367, null, null],
  "alibaba-cn/qwen3.7-max": [1.65, 4.951, 0.33, 2.0625],
  "alibaba-cn/glm-5.1": [0.825, 3.301, 0.165, 1.03125],
  "alibaba-cn/qwen3.7-flash": [0.02962, 0.1185, 0.005924, 0.03703],
  "alibaba-cn/glm-5.3": [1.1, 3.851, 0.275, 0],
  "alibaba-cn/deepseek-v4.1-flash": [0.29754, 1.19015, 0.01488, null],
  "alibaba-cn/qwen4-max": [1.497163, 4.491489, 0.074858, 1.871454],
  "alibaba-cn/qwen-mt-plus": [0.259, 0.775, null, null],
  "alibaba-cn/kimi-k2.6": [0.929, 3.858, 0.1858, 1.16125],
  "alibaba-cn/glm-5": [0.573, 2.58, null, null],
  "alibaba-cn/qwen-plus-character": [0.115, 0.287, null, null],
  "alibaba-cn/qwen3-omni-flash": [0.258, 0.989, null, null],
  "alibaba-cn/qwen-vl-ocr": [0.043, 0.072, null, null],
  "alibaba-cn/qwen3.8-max": [1.77744, 5.33231, 0.22218, 2.22179],
  "alibaba-cn/qwen3.5-plus": [0.115, 0.688, null, null],
  "alibaba-cn/kimi-k2.5": [0.574, 3.011, 0.1148, 0.7175],
  "alibaba-cn/MiniMax-M2.5": [0.3, 1.2, null, null],
  "alibaba-cn/qwen-doc-turbo": [0.087, 0.144, null, null],
  "alibaba-cn/qwen3.7-plus": [0.2208, 0.8808, 0.04416, 0.276],
  "alibaba-cn/qwen3.5-122b-a10b": [0.119773, 0.958184, null, null],
  "alibaba-cn/qwen3.6-35b-a3b": [0.269489, 1.616936, null, null],
  "alibaba-cn/kimi-k3.1-pro-prime": [3.892624, 20.361418, 0.194631, null],
  "alibaba-cn/qwen3.5-flash": [0.029, 0.287, null, null],
  "alibaba-cn/tongyi-intent-detect-v3": [0.058, 0.144, null, null],
  "alibaba-cn/qwen-long": [0.072, 0.287, null, null],
  "alibaba-cn/qwen3-coder-flash": [0.144, 0.574, 0.0288, 0.18],
  "alibaba-cn/kimi-k3.1-pro": [1.946312, 10.180709, 0.194631, null],
  "alibaba-cn/qwen3.6-flash": [0.165, 0.99, 0.0165, 0.20625],
  "alibaba-cn/qwen3.6-plus": [0.276, 1.651, 0.0276, 0.345],
  "alibaba-cn/qwen-flash": [0.022, 0.216, 0.0044, 0.0275],
  "alibaba-cn/qwen-max": [0.345, 1.377, null, null],
  "alibaba-cn/qwen3.8-omni-flash": [0.113, 0.382, 0.014, null],
  "alibaba-cn/qwen3-vl-plus": [0.143353, 1.433525, 0.028671, 0.179191],
  "alibaba-cn/kimi-k3": [2.827, 14.133, 0.283, null],
  "alibaba-cn/qwen3.5-35b-a3b": [0.059887, 0.479092, null, null],
  "alibaba-cn/qwen-plus": [0.115, 0.287, 0.023, 0.144],
  "alibaba-cn/qwen3.5-27b": [0.08983, 0.718638, null, null],
  "alibaba-cn/glm-5.2": [1.1, 3.851, 0.275, 0],
  "alibaba-cn/qwen3.8-flash": [0.11875, 0.40073, 0.014844, 0.185547],
  "alibaba-cn/deepseek-v4-flash-0731": [0.449149, 1.347447, null, null],
  "alibaba-cn/qwen3.5-397b-a17b": [0.172, 1.032, null, null],
  "alibaba-cn/qwen3.6-27b": [0.449149, 2.694894, null, null],
  "alibaba-cn/ZHIPU/GLM-5.3-Flash": [0.11985, 0.419476, 0.034457, null],
  "alibaba-cn/antdigital/Ling-3.1-flash": [0.075031, 0.225093, 0.015006, null],
  "alibaba-cn/kimi/kimi-k3.1-pro-highspeed": [3.895136, 20.374556, 0.194757, null],
  "alibaba-cn/siliconflow/deepseek-r1-0528": [0.5, 2.18, null, null],
  "alibaba-cn/siliconflow/deepseek-v3.2": [0.27, 0.42, null, null],
  "alibaba-cn/siliconflow/deepseek-v3.1-terminus": [0.27, 1, null, null],
  "alibaba-cn/siliconflow/deepseek-v3-0324": [0.25, 1, null, null],
  "alibaba-cn/stepfun/step-3.7-flash": [0.202247, 1.213485, 0.040449, null],
  "alibaba-cn/MiniMax/MiniMax-M2.1": [0.314607, 1.258428, 0.031461, null],
  "alibaba-cn/MiniMax/MiniMax-M3": [0.314607, 1.258428, 0.062921, null],
  "alibaba-cn/MiniMax/MiniMax-M2.7": [0.31513, 1.260521, 0.063026, null],
  "alibaba-cn/MiniMax/MiniMax-M3.1-Flash": [0.149813, 0.599252, 0.014981, null],
  "alibaba-cn/xiaomi/mimo-v2.6-pro-ultraspeed": [4.494387, 8.988775, 0.037453, null],
  "mistral/zai-glm-5-3": [1.4, 4.4, 0.14, null],
  "mistral/mistral-small-latest": [0.15, 0.6, 0.015, null],
  "mistral/deepseek-v4-1-flash-1017": [0.3, 1.2, 0.007, null],
  "mistral/mistral-large-4": [0.7, 2.1, 0.07, null],
  "mistral/ministral-8b-latest": [0.15, 0.15, 0.015, null],
  "mistral/mistral-medium-2604": [1.5, 7.5, 0.15, null],
  "mistral/mistral-medium-latest": [1.5, 7.5, 0.15, null],
  "mistral/ministral-14b-2512": [0.2, 0.2, 0.02, null],
  "mistral/mistral-small-2603": [0.15, 0.6, 0.015, null],
  "mistral/mistral-embed": [0.1, 0, 0.01, null],
  "mistral/zai-glm-5-3-flash": [0.15, 0.5, 0.03, null],
  "mistral/magistral-medium-latest": [1.5, 7.5, 0.15, null],
  "mistral/codestral-latest": [0.3, 0.9, 0.03, null],
  "mistral/ministral-8b-2512": [0.15, 0.15, 0.015, null],
  "mistral/voxtral-small-2507": [0.1, 0.3, null, null],
  "mistral/codestral-2508": [0.3, 0.9, 0.03, null],
  "mistral/mistral-large-latest": [0.7, 2.1, 0.07, null],
  "mistral/mistral-large-2512": [0.5, 1.5, 0.05, null],
  "mistral/voxtral-small-latest": [0.1, 0.3, null, null],
  "mistral/ministral-3b-latest": [0.1, 0.1, 0.01, null],
  "mistral/ministral-14b-latest": [0.2, 0.2, 0.02, null],
  "mistral/ministral-3b-2512": [0.1, 0.1, 0.01, null],
  "xai/grok-4.7": [2, 6, 0.5, null],
  "xai/grok-4.20-multi-agent-0309": [1.25, 2.5, 0.2, null],
  "xai/grok-4.20-0309-reasoning": [1.25, 2.5, 0.2, null],
  "xai/grok-4.20-0309-non-reasoning": [1.25, 2.5, 0.2, null],
  "xai/grok-4.5": [2, 6, 0.3, null],
  "xai/grok-4.3": [1.25, 2.5, 0.2, null],
  "xai/grok-4.6": [2, 6, 0.5, null],
  "zhipuai/glm-4.6": [0.6, 2.2, 0.11, 0],
  "zhipuai/glm-5.1": [0.89637, 3.58548, 0.19421, 0],
  "zhipuai/glm-5.3": [1.19516, 4.18306, 0.29879, 0],
  "zhipuai/glm-5.3-flash": [0.11952, 0.41831, 0.03436, 0],
  "zhipuai/glm-4.5-flash": [0, 0, 0, 0],
  "zhipuai/glm-5": [0.59758, 2.68911, 0.1494, 0],
  "zhipuai/glm-5.3-flashx-legal": [0.29943, 1.04801, 0.08534, 0],
  "zhipuai/glm-4.5-air": [0.11952, 0.89637, 0.0239, 0],
  "zhipuai/glm-4.5v": [0.29879, 0.89637, 0.05976, 0],
  "zhipuai/glm-5.3-flashx": [0.29879, 1.04577, 0.08516, 0],
  "zhipuai/glm-4.5": [0.6, 2.2, 0.11, 0],
  "zhipuai/glm-4.6v": [0.1494, 0.44819, 0.02988, 0],
  "zhipuai/glm-4.6v-flash": [0, 0, 0, 0],
  "zhipuai/glm-4.7-flash": [0, 0, 0, 0],
  "zhipuai/glm-5v-turbo": [0.74698, 3.28669, 0.17927, 0],
  "zhipuai/glm-4.7-flashx": [0.0747, 0.44819, 0.01494, 0],
  "zhipuai/glm-5.2": [1.19516, 4.18306, 0.29879, 0],
  "zhipuai/glm-4.7": [0.44819, 2.09153, 0.08964, 0],
  "zai/glm-4-32b-0414-128k": [0.1, 0.1, null, null],
  "zai/glm-4.6": [0.6, 2.2, 0.11, 0],
  "zai/glm-5.1": [1.4, 4.4, 0.26, 0],
  "zai/glm-5.3": [1.4, 4.4, 0.26, 0],
  "zai/glm-5.3-flash": [0.15, 0.5, 0.03, 0],
  "zai/glm-4.5-flash": [0, 0, 0, 0],
  "zai/glm-5": [1, 3.2, 0.2, 0],
  "zai/glm-5.3-flashx-legal": [0.37, 1.25, 0.075, 0],
  "zai/glm-4.5-air": [0.2, 1.1, 0.03, 0],
  "zai/glm-4.5v": [0.6, 1.8, 0.11, 0],
  "zai/glm-5.3-flashx": [0.37, 1.25, 0.075, 0],
  "zai/glm-4.5": [0.6, 2.2, 0.11, 0],
  "zai/glm-4.6v": [0.3, 0.9, 0.05, 0],
  "zai/glm-4.6v-flash": [0, 0, 0, 0],
  "zai/glm-4.7-flash": [0, 0, 0, 0],
  "zai/glm-5v-turbo": [1.2, 4, 0.24, 0],
  "zai/glm-4.7-flashx": [0.07, 0.4, 0.01, 0],
  "zai/glm-5.2": [1.4, 4.4, 0.26, 0],
  "zai/glm-5-turbo": [1.2, 4, 0.24, 0],
  "zai/glm-4.7": [0.6, 2.2, 0.11, 0],
  "cohere/command-r-plus-08-2024": [2.5, 10, null, null],
  "cohere/north-small-translate-1.0": [0, 0, null, null],
  "cohere/command-r7b-arabic-02-2025": [0.0375, 0.15, null, null],
  "cohere/north-mini-code-1.0": [0, 0, null, null],
  "cohere/north-small-translate-09-2026": [0, 0, null, null],
  "cohere/command-a-vision-07-2025": [2.5, 10, null, null],
  "cohere/command-r7b-12-2024": [0.0375, 0.15, null, null],
  "cohere/north-mini-code-1-0": [0, 0, null, null],
  "cohere/command-r-08-2024": [0.15, 0.6, null, null],
  "cohere/command-a-plus-05-2026": [0, 0, null, null],
  "cohere/command-a-reasoning-08-2025": [2.5, 10, null, null],
  "cohere/command-a-translate-08-2025": [2.5, 10, null, null],
  "cohere/command-a-03-2025": [2.5, 10, null, null],
  "cohere/c4ai-aya-expanse-32b": [0.5, 1.5, null, null],
  "groq/llama-3.1-8b-instant": [0.05, 0.08, null, null],
  "groq/llama-3.3-70b-versatile": [0.59, 0.79, null, null],
  "groq/allam-2-7b": [0, 0, null, null],
  "groq/meta-llama/llama-prompt-guard-2-86m": [0.04, 0.04, null, null],
  "groq/meta-llama/llama-prompt-guard-2-22m": [0.03, 0.03, null, null],
  "groq/openai/gpt-oss-safeguard-20b": [0.17, 0.36, 0.09, null],
  "groq/openai/gpt-oss-20b": [0.17, 0.36, 0.09, null],
  "groq/openai/gpt-oss-120b": [0.33, 0.71, 0.17, null],
  "groq/qwen/qwen3.8-27b": [0.8, 4, null, null],
  "cerebras/qwen-3.8-27b": [0.99, 1.49, 0.99, null],
  "cerebras/gpt-oss-120b": [0.35, 0.75, 0.35, null],
  "openrouter/google/lyria-3-pro-preview": [0, 0, null, null],
  "openrouter/google/gemini-2.5-pro-preview": [1.25, 10, 0.125, 0.375],
  "openrouter/google/gemini-3.7-flash": [0.75, 3.75, 0.075, 0.041667],
  "openrouter/google/gemma-2-27b-it": [0.65, 0.65, null, null],
  "openrouter/google/gemini-3.1-flash-lite-image": [0.25, 1.5, null, null],
  "openrouter/google/gemini-3.1-flash-lite": [0.25, 1.5, 0.025, 0.083333],
  "openrouter/google/gemini-3.1-pro-preview": [2, 12, 0.2, 0.375],
  "openrouter/google/gemini-3.1-flash-image": [0.5, 3, null, null],
  "openrouter/google/gemini-3.5-flash": [1.5, 9, 0.15, 0.083333],
  "openrouter/google/gemini-2.5-flash-lite": [0.1, 0.4, 0.01, 0.083333],
  "openrouter/google/gemini-omni-1.2-flash": [1.5, 9, null, null],
  "openrouter/google/gemini-3.1-flash-image-preview": [0.5, 3, null, null],
  "openrouter/google/gemma-3-4b-it": [0.05, 0.1, null, null],
  "openrouter/google/gemini-4-neon": [3, 15, 0.15, 0.083333],
  "openrouter/google/gemini-3-pro-image-preview": [2, 12, 0.2, 0.375],
  "openrouter/google/gemma-4-31b-it": [0.2, 0.4, null, null],
  "openrouter/google/gemini-3.5-flash-lite": [0.3, 2.5, 0.03, 0.083333],
  "openrouter/google/gemma-3-27b-it": [0.08, 0.45, 0.04, null],
  "openrouter/google/gemini-4-hydrogen": [1.5, 7.5, 0.075, 0.083333],
  "openrouter/google/gemini-nano-banana-2.1": [1.5, 7.5, null, null],
  "openrouter/google/gemini-3-pro-image": [2, 12, 0.2, 0.375],
  "openrouter/google/gemini-3-flash-preview": [0.5, 3, 0.05, 0.083333],
  "openrouter/google/gemini-3.1-pro-preview-customtools": [2, 12, 0.2, 0.375],
  "openrouter/google/lyria-3-clip-preview": [0, 0, null, null],
  "openrouter/google/gemini-omni-1.1-flash": [1.5, 9, null, null],
  "openrouter/google/gemini-3.8-flash": [0.75, 3.75, 0.075, 0.041667],
  "openrouter/google/gemini-3.6-flash": [0.75, 3.75, 0.075, 0.041667],
  "openrouter/google/gemma-4-26b-a4b-it": [0.0765, 0.255, 0.0425, null],
  "openrouter/google/gemini-4-carbon": [4, 20, 0.2, 0.375],
  "openrouter/google/gemini-3.1-flash-lite-preview": [0.25, 1.5, 0.025, 0.083333],
  "openrouter/google/gemini-2.5-flash-image": [0.3, 2.5, 0.03, 0.083333],
  "openrouter/google/gemma-4-31b-it:free": [0, 0, null, null],
  "openrouter/google/gemma-3-12b-it": [0.05, 0.15, null, null],
  "openrouter/google/gemini-4-argon": [4, 20, 0.2, 0.375],
  "openrouter/google/gemma-4-26b-a4b-it:free": [0, 0, null, null],
  "openrouter/inclusionai/lingsante-3.1-air-vl": [0.06, 0.18, 0.012, null],
  "openrouter/inclusionai/ling-3.2-air": [0.5, 1, 0.05, null],
  "openrouter/inclusionai/ling-3.2-flash": [0.3, 0.9, 0.06, null],
  "openrouter/inclusionai/ling-3.1-flash": [0.075, 0.225, 0.015, null],
  "openrouter/inclusionai/ling-3.0-flash": [0.021, 0.063, 0.0042, null],
  "openrouter/inclusionai/ling-3.0-flash-vl": [0.06, 0.18, 0.012, null],
  "openrouter/meta/muse-spark-1.2": [1.25, 4.25, 0.15, null],
  "openrouter/meta/muse-spark-1.3-contributor": [0.1, 0.2, 0.002, null],
  "openrouter/meta/muse-spark-1.2-contributor": [0.1, 0.2, 0.002, null],
  "openrouter/meta/muse-ember": [0.1, 0.5, 0.004, 0.125],
  "openrouter/meta/muse-spark-1.3": [1.25, 4.25, 0.15, null],
  "openrouter/meta/muse-spark-open": [1.25, 4.25, 0.15, null],
  "openrouter/meta/muse-wonder": [4, 20, 0.2, null],
  "openrouter/meta/muse-glimmer-30b": [0.3, 1.2, 0.04, null],
  "openrouter/meta/muse-spark-1.1": [1.25, 4.25, 0.15, null],
  "openrouter/relace/relace-search": [1, 3, null, null],
  "openrouter/relace/relace-apply-3": [0.85, 1.25, null, null],
  "openrouter/bytedance/ui-tars-1.5-7b": [0.1, 0.2, 0.1, null],
  "openrouter/liquid/lfm-3-1.7b:free": [0, 0, null, null],
  "openrouter/liquid/lfm-2.5-24b-a2b": [0.05, 0.7, 0.025, null],
  "openrouter/liquid/lfm-3-1.7b": [0.08, 0.2, 0.02, null],
  "openrouter/microsoft/phi-4": [0.07, 0.14, null, null],
  "openrouter/~moonshotai/kimi-pro-latest": [0.2403, 8.1523, 0.2, null],
  "openrouter/~moonshotai/kimi-latest": [0.1453, 12.2894, 0.14, null],
  "openrouter/meta-llama/llama-3.2-3b-instruct": [0.05, 0.33, null, null],
  "openrouter/meta-llama/llama-3.1-70b-instruct": [0.72, 0.72, null, null],
  "openrouter/meta-llama/llama-3.1-8b-instruct": [0.05, 0.08, 0.025, null],
  "openrouter/meta-llama/llama-3.3-70b-instruct": [0.59, 0.79, 0.295, null],
  "openrouter/meta-llama/llama-guard-4-12b": [0.18, 0.18, null, null],
  "openrouter/meta-llama/llama-4-maverick": [0.35, 1, 0.17, null],
  "openrouter/meta-llama/llama-4-scout": [0.1, 0.3, null, null],
  "openrouter/thedrummer/skyfall-36b-v2": [0.55, 0.8, 0.25, null],
  "openrouter/thedrummer/unslopnemo-12b": [0.4, 0.4, null, null],
  "openrouter/thedrummer/cydonia-24b-v4.1": [0.3, 0.5, 0.15, null],
  "openrouter/amazon/nova-premier-v1": [2.5, 12.5, 0.625, null],
  "openrouter/amazon/nova-micro-v1": [0.035, 0.14, null, null],
  "openrouter/amazon/nova-lite-v1": [0.06, 0.24, null, null],
  "openrouter/amazon/ergo-1.0": [1, 3, 0.03, null],
  "openrouter/amazon/nova-2-lite-v1": [0.3, 2.5, null, null],
  "openrouter/amazon/nova-pro-v1": [0.8, 3.2, null, null],
  "openrouter/bytedance-seed/seed-2-1-turbo": [0.5, 2.5, null, null],
  "openrouter/bytedance-seed/seed-2.0-mini": [0.1, 0.4, null, null],
  "openrouter/bytedance-seed/seed-2.0-lite": [0.25, 2, null, null],
  "openrouter/anthracite-org/magnum-v4-72b": [2.5, 5, 2.5, null],
  "openrouter/tencent/hy4-preview": [0.834, 2.501, 0.042, null],
  "openrouter/tencent/hy-mt2-30b-a3b": [0.074, 0.295, null, null],
  "openrouter/tencent/hy3": [0.132, 0.528, 0.033, null],
  "openrouter/tencent/hy4": [0.417, 1.2505, 0.021, null],
  "openrouter/tencent/hy4-flash": [0.07, 0.281, 0.003, null],
  "openrouter/tencent/hy-mt2-1.8b": [0.044, 0.177, null, null],
  "openrouter/tencent/hy-mt2-7b": [0.074, 0.295, null, null],
  "openrouter/ricursiveai/ripple-65b-preview": [0.1, 0.3, 0.025, null],
  "openrouter/writer/palmyra-x5": [0.6, 6, null, null],
  "openrouter/thinkingmachines/inkling": [1, 4.05, 0.17, null],
  "openrouter/thinkingmachines/inkling-2-small": [0.15, 0.5, 0.03, null],
  "openrouter/thinkingmachines/inkling-small": [0.45, 1.2, 0.1, null],
  "openrouter/thinkingmachines/inkling-2-mini": [0.06, 0.24, 0.012, null],
  "openrouter/inference-net/schematron-v2-turbo": [0.03, 0.15, 0.03, null],
  "openrouter/inference-net/schematron-v2-small": [0.05, 0.23, 0.05, null],
  "openrouter/upstage/solar-pro-4-contributor": [0.09, 0.36, 0.018, null],
  "openrouter/upstage/solar-pro4": [0.15, 0.6, 0.03, null],
  "openrouter/upstage/solar-mini4": [0.05, 0.2, 0.005, null],
  "openrouter/upstage/solar-mini-4-5": [0.01, 0.04, 0.001, null],
  "openrouter/reflection/beam-1.0-501b-a23b": [0.25, 1, 0.05, null],
  "openrouter/openai/gpt-4o-2024-08-06": [2.5, 10, 1.25, null],
  "openrouter/openai/gpt-5-pro": [15, 120, null, null],
  "openrouter/openai/gpt-6.2-astra": [8, 40, 0.4, 10],
  "openrouter/openai/gpt-5.5": [5, 30, 0.5, null],
  "openrouter/openai/gpt-audio-mini": [0.6, 2.4, null, null],
  "openrouter/openai/gpt-6.2-sol": [2, 10, 0.1, 2.5],
  "openrouter/openai/gpt-6-luna-pro": [0.1, 0.5, 0.01, 0.125],
  "openrouter/openai/gpt-oss-safeguard-20b": [0.17, 0.36, 0.09, null],
  "openrouter/openai/gpt-6-sol-pro": [2, 10, 0.2, 2.5],
  "openrouter/openai/gpt-6.1-sol-pro": [2, 10, 0.1, 2.5],
  "openrouter/openai/gpt-3.5-turbo-0613": [1, 2, null, null],
  "openrouter/openai/gpt-4o": [2.5, 10, 1.25, null],
  "openrouter/openai/gpt-5.6-terra-pro": [2, 12, 0.2, 2.5],
  "openrouter/openai/gpt-5.6-luna": [0.2, 1.2, 0.02, 0.25],
  "openrouter/openai/gpt-5.1-codex-max": [1.25, 10, 0.125, null],
  "openrouter/openai/gpt-5.6-sol-pro": [5, 30, 0.5, 6.25],
  "openrouter/openai/o3": [2, 8, 0.5, null],
  "openrouter/openai/gpt-5.4-pro": [30, 180, null, null],
  "openrouter/openai/gpt-5.2-codex": [1.75, 14, 0.175, null],
  "openrouter/openai/gpt-5.3-codex": [1.75, 14, 0.175, null],
  "openrouter/openai/gpt-6.1-terra-pro": [1, 5, 0.05, 1.25],
  "openrouter/openai/gpt-6.2-astra-pro": [8, 40, 0.4, 10],
  "openrouter/openai/gpt-5-nano": [0.05, 0.4, 0.005, null],
  "openrouter/openai/gpt-6.1-terra": [1, 5, 0.05, 1.25],
  "openrouter/openai/gpt-6-astra": [10, 50, 1, 12.5],
  "openrouter/openai/gpt-4o-mini-2024-07-18": [0.15, 0.6, 0.075, null],
  "openrouter/openai/gpt-5-mini": [0.25, 2, 0.025, null],
  "openrouter/openai/gpt-4.1-mini": [0.4, 1.6, 0.1, null],
  "openrouter/openai/gpt-4.1-nano": [0.1, 0.4, 0.03, null],
  "openrouter/openai/gpt-oss-20b": [0.17, 0.36, 0.09, null],
  "openrouter/openai/gpt-6-luna": [0.1, 0.5, 0.01, 0.125],
  "openrouter/openai/gpt-audio": [2.5, 10, null, null],
  "openrouter/openai/gpt-5.1-codex-mini": [0.25, 2, 0.03, null],
  "openrouter/openai/gpt-5.4-mini": [0.75, 4.5, 0.075, null],
  "openrouter/openai/gpt-5.2": [1.75, 14, 0.175, null],
  "openrouter/openai/gpt-5.4-image-2": [8, 15, 2, null],
  "openrouter/openai/gpt-3.5-turbo-16k": [3, 4, null, null],
  "openrouter/openai/gpt-4o-mini": [0.15, 0.6, 0.075, null],
  "openrouter/openai/gpt-6.2-sol-pro": [2, 10, 0.1, 2.5],
  "openrouter/openai/gpt-4": [30, 60, null, null],
  "openrouter/openai/gpt-5-image": [10, 10, 1.25, null],
  "openrouter/openai/gpt-4.1": [2, 8, 0.5, null],
  "openrouter/openai/gpt-5.6-terra": [2, 12, 0.2, 2.5],
  "openrouter/openai/gpt-6-sol": [2, 10, 0.2, 2.5],
  "openrouter/openai/gpt-6-astra-pro": [10, 50, 1, 12.5],
  "openrouter/openai/gpt-5.2-pro": [21, 168, null, null],
  "openrouter/openai/gpt-5.4-nano": [0.2, 1.25, 0.02, null],
  "openrouter/openai/gpt-5.6-sol": [5, 30, 0.5, 6.25],
  "openrouter/openai/o3-pro": [20, 80, null, null],
  "openrouter/openai/gpt-5.5-pro": [30, 180, null, null],
  "openrouter/openai/gpt-5": [1.25, 10, 0.125, null],
  "openrouter/openai/gpt-5.4": [2.5, 15, 0.25, null],
  "openrouter/openai/gpt-6.1-sol": [2, 10, 0.1, 2.5],
  "openrouter/openai/gpt-oss-120b": [0.03, 0.187, 0.03, null],
  "openrouter/openai/gpt-4o-2024-11-20": [2.5, 10, 1.25, null],
  "openrouter/openai/gpt-5.1": [1.25, 10, 0.125, null],
  "openrouter/openai/gpt-5.1-codex": [1.25, 10, 0.13, null],
  "openrouter/openai/gpt-4o-2024-05-13": [5, 15, null, null],
  "openrouter/openai/gpt-5.6-luna-pro": [0.2, 1.2, 0.02, 0.25],
  "openrouter/openai/gpt-chat-latest": [5, 30, 0.5, null],
  "openrouter/perceptron/perceptron-mk1": [0.15, 1.5, null, null],
  "openrouter/perceptron/perceptron-mk1.5": [0.15, 1.5, null, null],
  "openrouter/radixark/daisyrose-27b": [0.15, 1.875, 0.0375, null],
  "openrouter/openrouter/free": [0, 0, null, null],
  "openrouter/tngtech/deepseek-r1t2-chimera": [1, 2.625, 0.02, null],
  "openrouter/~anthropic/claude-haiku-latest": [0.1, 0.5, 0.01, 0.125],
  "openrouter/~anthropic/claude-opus-latest": [4, 20, 0.2, 5],
  "openrouter/~anthropic/claude-sonnet-latest": [2, 10, 0.1, 2.5],
  "openrouter/~anthropic/claude-fable-latest": [8, 40, 0.2, 10],
  "openrouter/aion-labs/aion-3.5": [3, 6, 0.75, null],
  "openrouter/aion-labs/aion-rp-llama-3.1-8b": [0.8, 1.6, null, null],
  "openrouter/aion-labs/aion-3.0-mini": [0.7, 1.4, 0.18, null],
  "openrouter/aion-labs/aion-3.0": [3, 6, 0.75, null],
  "openrouter/aion-labs/aion-2.0": [0.8, 1.6, 0.2, null],
  "openrouter/aion-labs/aion-3.5-mini": [0.7, 1.4, 0.18, null],
  "openrouter/motif-technologies/motif-3": [0.3, 1.2, 0.06, null],
  "openrouter/fireworks/ember-1": [3, 15, 0.3, null],
  "openrouter/elorian/glimpse": [0.6, 3, 0.06, null],
  "openrouter/nvidia/nemotron-3.5-super-vl:free": [0, 0, null, null],
  "openrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free": [0, 0, null, null],
  "openrouter/nvidia/nemotron-3.5-lightning:free": [0, 0, null, null],
  "openrouter/nvidia/nemotron-3-nano-30b-a3b": [0.06, 0.24, 0.012, null],
  "openrouter/nvidia/nemotron-3-super-120b-a12b": [0.075, 0.4, null, null],
  "openrouter/nvidia/nemotron-3-ultra-550b-a55b": [0.5, 2.15, 0.1, null],
  "openrouter/nvidia/nemotron-3.5-super-vl": [0.15, 0.47, 0.02, null],
  "openrouter/nvidia/nemotron-3-ultra-550b-a55b:free": [0, 0, null, null],
  "openrouter/nvidia/nemotron-3.5-lightning": [0.05, 0.16, 0.01, null],
  "openrouter/z-ai/glm-5.3-prime": [1.68, 5.28, 0.336, null],
  "openrouter/z-ai/glm-4.6": [0.5, 2, 0.1, null],
  "openrouter/z-ai/glm-5.1": [1.4, 4.4, 0.26, null],
  "openrouter/z-ai/glm-5.3": [0.0699, 1.4, 0.0689, null],
  "openrouter/z-ai/glm-5.3-flash": [0.15, 0.5, 0.03, null],
  "openrouter/z-ai/glm-5": [1, 3.2, 0.2, null],
  "openrouter/z-ai/glm-5.3-flashx-legal": [0.37, 1.25, 0.075, null],
  "openrouter/z-ai/glm-4.5-air": [0.2, 1.1, 0.03, null],
  "openrouter/z-ai/glm-4.5v": [0.6, 1.8, 0.11, null],
  "openrouter/z-ai/glm-5.3-flashx": [0.37, 1.25, 0.075, null],
  "openrouter/z-ai/glm-4.5": [0.6, 2.2, 0.11, null],
  "openrouter/z-ai/glm-4.6v": [0.3, 0.9, 0.05, null],
  "openrouter/z-ai/glm-4.7-flash": [0.0605, 0.4, null, null],
  "openrouter/z-ai/glm-5v-turbo": [1.2, 4, 0.24, null],
  "openrouter/z-ai/glm-5.2": [0.007, 5.8, 0.006, null],
  "openrouter/z-ai/glm-5-turbo": [1.2, 4, 0.24, null],
  "openrouter/z-ai/glm-4.7": [0.4, 1.75, 0.08, null],
  "openrouter/deepseek/deepseek-v4-pro": [0.75386, 1.5099, 0.21, null],
  "openrouter/deepseek/deepseek-v4.1-flash-1017": [0.02, 0.2, 0.001, null],
  "openrouter/deepseek/deepseek-v4-flash": [0.12, 0.17, 0.024, null],
  "openrouter/deepseek/deepseek-r1-0528": [0.5, 2.18, null, null],
  "openrouter/deepseek/deepseek-v4.1-flash": [0.051, 0.567, 0.018, null],
  "openrouter/deepseek/deepseek-v3.2": [0.26, 0.38, 0.13, null],
  "openrouter/deepseek/deepseek-v4-pro-0813": [0.111, 4.3, 0.097, null],
  "openrouter/deepseek/deepseek-v3.2-exp": [0.27, 0.41, null, null],
  "openrouter/deepseek/deepseek-v4-flash-vision-exp": [0.2156, 0.6468, 0.00686, null],
  "openrouter/deepseek/deepseek-chat": [0.2574, 1.0287, null, null],
  "openrouter/deepseek/deepseek-v3.1-terminus": [0.27, 1, null, null],
  "openrouter/deepseek/deepseek-chat-v3.1": [0.25, 0.95, 0.13, null],
  "openrouter/deepseek/deepseek-chat-v3-0324": [0.25, 1, null, null],
  "openrouter/deepseek/deepseek-v4-flash-0731": [0.0456, 0.27, 0.035, null],
  "openrouter/gryphe/mythomax-l2-13b": [0.3, 0.5, 0.2, null],
  "openrouter/minimax/minimax-m3.1-flash": [0.075, 0.3, 0.0075, null],
  "openrouter/minimax/minimax-m3": [0.23, 0.96, 0.05, null],
  "openrouter/minimax/minimax-m2.7": [0.6, 1.8, null, null],
  "openrouter/minimax/minimax-m2.5": [0.3, 1.2, 0.06, null],
  "openrouter/ibm-granite/granite-4.2-8b": [0.06, 0.15, 0.015, null],
  "openrouter/baidu/ernie-5.5-flash-preview:free": [0, 0, null, null],
  "openrouter/baidu/ernie-light-dt-1.0-intl": [1.13, 3.94, 0.113, null],
  "openrouter/moonshotai/kimi-k2-0905": [0.6, 2.5, null, null],
  "openrouter/moonshotai/kimi-k2.6": [0.65, 3.41, 0.15, null],
  "openrouter/moonshotai/kimi-k2.5": [0.6, 3, null, null],
  "openrouter/moonshotai/kimi-k3.1-pro": [0.253, 8.8, 0.18, null],
  "openrouter/moonshotai/kimi-k3": [0.192, 16, 0.182, null],
  "openrouter/moonshotai/kimi-k2.7-code": [0.63, 3.5, 0.15, null],
  "openrouter/morph/morph-v3-large": [0.9, 1.9, null, null],
  "openrouter/morph/morph-v3-fast": [0.8, 1.2, null, null],
  "openrouter/stepfun/step-5-preview": [1, 2.7, 0.1, null],
  "openrouter/stepfun/step-3.7-flash": [0.2, 1.15, 0.04, null],
  "openrouter/stepfun/step-5": [1, 2.7, 0.1, null],
  "openrouter/prism-ml/ternary-bonsai-2-9b": [0.08, 0.13, 0.04, null],
  "openrouter/prism-ml/ternary-bonsai-2-27b": [0.075, 0.5, 0.0375, null],
  "openrouter/rekaai/reka-flash-3": [0.1, 0.2, null, null],
  "openrouter/rekaai/reka-edge": [0.1, 0.1, null, null],
  "openrouter/~deepseek/deepseek-flash-latest": [0.02, 0.2, 0.001, null],
  "openrouter/~deepseek/deepseek-v4-flash-latest": [0.0456, 0.27, 0.035, null],
  "openrouter/~deepseek/deepseek-pro-latest": [0.0999, 4.4, 0.0999, null],
  "openrouter/mistralai/mistral-small-3.2-24b-instruct": [0.075, 0.2, null, null],
  "openrouter/mistralai/pixtral-large-2502": [2, 6, null, null],
  "openrouter/mistralai/devstral-2512": [0.4, 2, 0.04, null],
  "openrouter/mistralai/mistral-nemo": [0.029, 0.03, null, null],
  "openrouter/mistralai/mixtral-8x22b-instruct": [2, 6, 0.2, null],
  "openrouter/mistralai/ministral-14b-2512": [0.2, 0.2, 0.02, null],
  "openrouter/mistralai/mistral-small-2603": [0.15, 0.6, 0.015, null],
  "openrouter/mistralai/voxtral-small-24b-2507": [0.1, 0.3, 0.01, null],
  "openrouter/mistralai/ministral-8b-2512": [0.15, 0.15, 0.015, null],
  "openrouter/mistralai/mistral-large": [2, 6, 0.2, null],
  "openrouter/mistralai/mistral-small-3.1-24b-instruct": [0.351, 0.555, null, null],
  "openrouter/mistralai/codestral-2508": [0.3, 0.9, 0.03, null],
  "openrouter/mistralai/mistral-saba": [0.2, 0.6, 0.02, null],
  "openrouter/mistralai/mistral-large-2512": [0.5, 1.5, 0.05, null],
  "openrouter/mistralai/mistral-large-4-0": [0.7, 2.1, 0.07, null],
  "openrouter/mistralai/mistral-large-2407": [2, 6, 0.2, null],
  "openrouter/mistralai/ministral-3b-2512": [0.1, 0.1, 0.01, null],
  "openrouter/mistralai/mistral-small-24b-instruct-2501": [0.05, 0.08, null, null],
  "openrouter/mistralai/mistral-medium-3-5": [1.5, 7.5, null, null],
  "openrouter/xiaomi/mimo-v2.6-pro-ultraspeed": [4.35, 8.7, 0.036, null],
  "openrouter/xiaomi/mimo-v2.6-pro": [0.435, 0.87, 0.0036, null],
  "openrouter/xiaomi/mimo-v2.6-flash-mopd": [0.5, 1, 0.05, null],
  "openrouter/xiaomi/mimo-v2.6-flash": [0.14, 0.28, 0.0028, null],
  "openrouter/x-ai/grok-4.7": [2, 6, 0.5, null],
  "openrouter/x-ai/grok-4.20-multi-agent": [1.25, 2.5, 0.2, null],
  "openrouter/x-ai/grok-4.5": [2, 6, 0.3, null],
  "openrouter/x-ai/grok-4.3": [1.25, 2.5, 0.2, null],
  "openrouter/x-ai/grok-4.6": [2, 6, 0.5, null],
  "openrouter/x-ai/grok-4.20": [1.25, 2.5, 0.2, null],
  "openrouter/recursive/flint-v1.0:free": [0, 0, null, null],
  "openrouter/~z-ai/glm-flash-latest": [0.0356, 0.0815, 0.03, null],
  "openrouter/~z-ai/glm-latest": [0.0698, 1.32, 0.0703, null],
  "openrouter/perplexity/sonar-pro": [3, 15, null, null],
  "openrouter/perplexity/sonar-pro-search": [3, 15, null, null],
  "openrouter/perplexity/sonar": [1, 1, null, null],
  "openrouter/perplexity/sonar-deep-research": [2, 8, null, null],
  "openrouter/perplexity/sonar-reasoning-pro": [2, 8, null, null],
  "openrouter/scaledown/extract": [0.04, 0, null, null],
  "openrouter/scaledown/summarize": [0.04, 0, null, null],
  "openrouter/scaledown/toolcall:free": [0, 0, null, null],
  "openrouter/~google/gemini-hydrogen-latest": [1.5, 7.5, 0.075, 0.083333],
  "openrouter/~google/gemini-flash-latest": [1.5, 7.5, 0.075, 0.083333],
  "openrouter/~google/gemini-neon-latest": [3, 15, 0.15, 0.083333],
  "openrouter/~google/gemini-pro-latest": [4, 20, 0.2, 0.375],
  "openrouter/~google/gemini-carbon-latest": [4, 20, 0.2, 0.375],
  "openrouter/cognitivecomputations/dolphin-mistral-24b-venice-edition": [0.2, 0.9, null, null],
  "openrouter/mancer/weaver": [0.3, 0.5, 0.3, null],
  "openrouter/sao10k/l3-lunaris-8b": [0.04, 0.05, null, null],
  "openrouter/undi95/remm-slerp-l2-13b": [0.3, 0.5, 0.2, null],
  "openrouter/~openai/gpt-sol-latest": [2, 10, 0.1, 2.5],
  "openrouter/~openai/gpt-astra-latest": [8, 40, 0.4, 10],
  "openrouter/~openai/gpt-luna-latest": [0.1, 0.5, 0.01, 0.125],
  "openrouter/~openai/gpt-terra-latest": [1, 5, 0.05, 1.25],
  "openrouter/~openai/gpt-mini-latest": [0.75, 4.5, 0.075, null],
  "openrouter/sakana/fugu-ultra": [5, 30, 0.5, null],
  "openrouter/sakana/sakana-namazu": [0.95, 4, 0.15, null],
  "openrouter/sakana/fugu-ultra-v2": [5, 30, 0.5, null],
  "openrouter/sakana/fugu-max": [2, 6, 0.25, null],
  "openrouter/particle-ai/particle-1": [0.07, 0.5, 0.03, null],
  "openrouter/cohere/command-r-plus-08-2024": [2.5, 10, null, null],
  "openrouter/cohere/command-a-plus": [0.3, 1.5, 0.15, null],
  "openrouter/cohere/command-a": [2.5, 10, null, null],
  "openrouter/cohere/command-r7b-12-2024": [0.0375, 0.15, null, null],
  "openrouter/cohere/command-r-08-2024": [0.15, 0.6, null, null],
  "openrouter/kt/midm-k-3.0-pro": [0.2, 0.8, 0.04, null],
  "openrouter/anthropic/claude-haiku-5.5": [0.1, 0.5, 0.01, 0.125],
  "openrouter/anthropic/claude-opus-4.5": [5, 25, 0.5, 6.25],
  "openrouter/anthropic/claude-sonnet-4.5": [3, 15, 0.3, 3.75],
  "openrouter/anthropic/claude-opus-4.1": [15, 75, 1.5, 18.75],
  "openrouter/anthropic/claude-opus-4.6": [5, 25, 0.5, 6.25],
  "openrouter/anthropic/claude-opus-5": [5, 25, 0.5, 6.25],
  "openrouter/anthropic/claude-fable-5.2": [8, 40, 0.2, 10],
  "openrouter/anthropic/claude-fable-5": [10, 50, 1, 12.5],
  "openrouter/anthropic/claude-opus-4.8": [5, 25, 0.5, 6.25],
  "openrouter/anthropic/claude-haiku-4.5": [1, 5, 0.1, 1.25],
  "openrouter/anthropic/claude-opus-4.7": [5, 25, 0.5, 6.25],
  "openrouter/anthropic/claude-fable-5.1": [10, 50, 0.25, 12.5],
  "openrouter/anthropic/claude-opus-5.5": [4, 20, 0.2, 5],
  "openrouter/anthropic/claude-sonnet-5": [2, 10, 0.2, 2.5],
  "openrouter/anthropic/claude-sonnet-5.5": [2, 10, 0.1, 2.5],
  "openrouter/anthropic/claude-sonnet-4.6": [3, 15, 0.3, 3.75],
  "openrouter/qwen/qwen3-30b-a3b": [0.12, 0.5, null, null],
  "openrouter/qwen/qwen-2.5-coder-32b-instruct": [0.66, 1, null, null],
  "openrouter/qwen/qwen3.7-max": [1.475, 4.425, 0.295, 1.84375],
  "openrouter/qwen/qwen3.7-flash": [0.03, 0.13, 0.006, 0.038],
  "openrouter/qwen/qwen3-32b": [0.08, 0.28, null, null],
  "openrouter/qwen/qwen3-vl-235b-a22b-instruct": [0.21, 1.9, 0.1, null],
  "openrouter/qwen/qwen3.5-9b": [0.085, 0.125, 0.0765, null],
  "openrouter/qwen/qwen4-max": [1.425, 4.275, 0.07125, 1.78125],
  "openrouter/qwen/qwen3.5-flash-02-23": [0.065, 0.26, null, null],
  "openrouter/qwen/qwen3.8-27b": [0.06, 1.96, 0.059, null],
  "openrouter/qwen/qwen3.8-max-prime": [4, 12, 0.5, null],
  "openrouter/qwen/qwen-2.5-72b-instruct": [0.36, 0.4, null, null],
  "openrouter/qwen/qwen3-coder-30b-a3b-instruct": [0.07, 0.28, null, null],
  "openrouter/qwen/qwen3.7-plus": [0.32, 1.28, 0.064, 0.4],
  "openrouter/qwen/qwen3-next-80b-a3b-instruct": [0.1, 1.1, 0.07, null],
  "openrouter/qwen/qwen3.8-2.4t-a95b": [2, 6, 0.25, null],
  "openrouter/qwen/qwen3-coder": [0.3, 1, 0.1, null],
  "openrouter/qwen/qwen3.5-122b-a10b": [0.26, 2.08, null, null],
  "openrouter/qwen/qwen3.6-35b-a3b": [0.1, 0.89, 0.035, null],
  "openrouter/qwen/qwen3-vl-8b-instruct": [0.25, 0.75, 0.12, null],
  "openrouter/qwen/qwen2.5-vl-72b-instruct": [0.8, 1, 0.4, null],
  "openrouter/qwen/qwen3-coder-flash": [0.195, 0.975, 0.039, 0.24375],
  "openrouter/qwen/qwen3.6-flash": [0.1875, 1.125, null, 0.234375],
  "openrouter/qwen/qwen3.6-plus": [0.325, 1.95, null, 0.40625],
  "openrouter/qwen/qwen3.8-omni-flash": [0.15, 0.47, 0.016, null],
  "openrouter/qwen/qwen3.5-35b-a3b": [0.14, 1, 0.05, null],
  "openrouter/qwen/qwen3-235b-a22b-2507": [0.14, 0.8, 0.05, null],
  "openrouter/qwen/qwen-plus": [0.26, 0.78, 0.052, 0.325],
  "openrouter/qwen/qwen3-14b": [0.12, 0.24, null, null],
  "openrouter/qwen/qwen3.5-27b": [0.26, 2.6, null, null],
  "openrouter/qwen/qwen3-30b-a3b-instruct-2507": [0.1, 0.3, 0.1, null],
  "openrouter/qwen/qwen3-coder-next": [0.12, 0.8, 0.07, null],
  "openrouter/qwen/qwen3.8-max-0902": [2, 6, 0.25, null],
  "openrouter/qwen/qwen3-vl-30b-a3b-instruct": [0.15, 0.6, null, null],
  "openrouter/qwen/qwen3.8-flash": [0.15, 0.47, 0.016, null],
  "openrouter/qwen/qwen3.5-plus-20260420": [0.3, 1.8, null, 0.375],
  "openrouter/qwen/qwen3.5-397b-a17b": [0.5, 3.6, 0.3, null],
  "openrouter/qwen/qwen3.6-27b": [0.25, 2, 0.025, null],
  "openrouter/qwen/qwen3.5-plus-02-15": [0.26, 1.56, null, null],
  "openrouter/nousresearch/hermes-4-405b": [1, 3, 0.2, null],
  "openrouter/~x-ai/grok-latest": [2, 6, 0.5, 0],
  "opencode/muse-wonder-1.0": [4, 20, 0.2, null],
  "opencode/deepseek-v4-pro": [1.74, 3.48, 0.145, null],
  "opencode/grok-build-0.1": [1, 2, 0.2, null],
  "opencode/muse-spark-1.2": [1.25, 4.25, 0.15, null],
  "opencode/claude-sonnet-5-5": [2, 10, 0.1, 2.5],
  "opencode/grok-4.7": [2, 6, 0.5, null],
  "opencode/longcat-2.5-free": [0, 0, 0, null],
  "opencode/glm-4.6": [0.6, 2.2, 0.1, null],
  "opencode/space-bunny-free": [0, 0, 0, 0],
  "opencode/mimo-v2.5-free": [0, 0, 0, null],
  "opencode/gpt-6.2-astra": [8, 40, 0.4, 10],
  "opencode/claude-sonnet-4": [3, 15, 0.3, 3.75],
  "opencode/gpt-5.5": [5, 30, 0.5, null],
  "opencode/inkling-2-small-free": [0, 0, 0, 0],
  "opencode/glm-5.1": [1.4, 4.4, 0.26, null],
  "opencode/glm-5.3": [0.56, 1.76, 0.104, null],
  "opencode/claude-opus-4-1": [15, 75, 1.5, 18.75],
  "opencode/mimo-v2-omni-free": [0, 0, 0, null],
  "opencode/mimo-v2.6-flash-free": [0, 0, 0, null],
  "opencode/gemini-3.7-flash": [0.75, 3.75, 0.075, null],
  "opencode/minimax-m3-free": [0, 0, 0, null],
  "opencode/deepseek-v4-flash": [0.14, 0.28, 0.028, null],
  "opencode/gpt-6.2-sol": [2, 10, 0.1, 2.5],
  "opencode/hy3-free": [0, 0, 0, null],
  "opencode/tidepool-alpha-free": [0, 0, 0, null],
  "opencode/north-mini-code-free": [0, 0, null, null],
  "opencode/muse-spark-1.2-contributor-free": [0, 0, 0, null],
  "opencode/iceman-free": [0, 0, 0, null],
  "opencode/deepseek-v4.1-flash": [0.12, 0.48, 0.0024, null],
  "opencode/glm-5.3-flash": [0.15, 0.5, 0.03, null],
  "opencode/step-5-preview-free": [0, 0, 0, null],
  "opencode/kimi-k2": [0.4, 2.5, 0.4, null],
  "opencode/gpt-5.3-codex-spark": [1.75, 14, 0.175, null],
  "opencode/gemini-3.5-flash": [1.5, 9, 0.15, null],
  "opencode/x-preview-f-free": [0, 0, 0, null],
  "opencode/laguna-s-2.1-free": [0, 0, 0, null],
  "opencode/crouton-alpha-free": [0, 0, 0, null],
  "opencode/kimi-k2.6": [0.95, 4, 0.16, null],
  "opencode/qwen3.6-plus-free": [0, 0, 0, null],
  "opencode/mistral-large-4": [0.68, 2.09, 0.07, null],
  "opencode/ling-3.0-tiny-free": [0, 0, null, null],
  "opencode/muse-ember-1.0": [0.1, 0.5, 0.004, 0],
  "opencode/glm-5": [1, 3.2, 0.2, null],
  "opencode/claude-opus-5": [5, 25, 0.5, 6.25],
  "opencode/claude-opus-4-8": [5, 25, 0.5, 6.25],
  "opencode/flint-40b-free": [0, 0, 0, null],
  "opencode/longcat-2.0-free": [0, 0, 0, null],
  "opencode/gemini-4-neon": [3, 15, 0.15, null],
  "opencode/gpt-5.6-luna": [0.2, 1.2, 0.02, 0.25],
  "opencode/trinity-large-preview-free": [0, 0, null, null],
  "opencode/gemini-3-pro": [2, 12, 0.2, null],
  "opencode/gpt-5.1-codex-max": [1.25, 10, 0.125, null],
  "opencode/mimo-v2-pro-free": [0, 0, 0, null],
  "opencode/claude-sonnet-4-5": [3, 15, 0.3, 3.75],
  "opencode/qwen3.8-max": [2, 6, 0.25, 2.5],
  "opencode/qwen3.5-plus": [0.2, 1.2, 0.02, 0.25],
  "opencode/claude-3-5-haiku": [0.8, 4, 0.08, 1],
  "opencode/claude-fable-5": [10, 50, 1, 12.5],
  "opencode/minimax-m3": [0.3, 1.2, 0.06, null],
  "opencode/fledge-alpha-free": [0, 0, null, null],
  "opencode/nemotron-3-super-free": [0, 0, 0, null],
  "opencode/gemini-3.5-flash-lite": [0.3, 2.5, 0.03, null],
  "opencode/kimi-k2.5": [0.6, 3, 0.1, null],
  "opencode/grok-4.5": [2, 6, 0.3, null],
  "opencode/gemini-4-hydrogen": [1.5, 7.5, 0.075, null],
  "opencode/minimax-m2.7": [0.3, 1.2, 0.06, null],
  "opencode/muse-spark-1.3-contributor-free": [0, 0, 0, null],
  "opencode/deepseek-v4-flash-vision-exp": [0.14, 0.28, 0.028, null],
  "opencode/qwen3-coder": [0.45, 1.8, null, null],
  "opencode/gpt-5.4-pro": [30, 180, 30, null],
  "opencode/kimi-k2-thinking": [0.4, 2.5, 0.4, null],
  "opencode/gpt-5.2-codex": [1.75, 14, 0.175, null],
  "opencode/gpt-5.3-codex": [1.75, 14, 0.175, null],
  "opencode/ll-alpha-free": [0, 0, 0, null],
  "opencode/claude-opus-4-6": [5, 25, 0.5, 6.25],
  "opencode/big-pickle": [0, 0, 0, 0],
  "opencode/mimo-v2-flash-free": [0, 0, 0, null],
  "opencode/exo-free": [0, 0, null, null],
  "opencode/claude-opus-5-5": [4, 20, 0.2, 5],
  "opencode/minimax-m2.5": [0.3, 1.2, 0.06, null],
  "opencode/kimi-k2.5-free": [0, 0, 0, null],
  "opencode/hy4-flash-free": [0, 0, 0, null],
  "opencode/claude-sonnet-4-6": [3, 15, 0.3, 3.75],
  "opencode/qwen4-max-free": [0, 0, 0, 0],
  "opencode/gpt-5-nano": [0.05, 0.4, 0.005, null],
  "opencode/gpt-6-astra": [10, 50, 1, 12.5],
  "opencode/pulse-alpha-free": [0, 0, 0, null],
  "opencode/ling-3.1-flash-free": [0, 0, 0, null],
  "opencode/kimi-k3.1-pro": [2, 10, 0.2, 2],
  "opencode/claude-fable-5-1": [10, 50, 0.25, 12.5],
  "opencode/hy3-preview-free": [0, 0, 0, null],
  "opencode/claude-opus-4-5": [5, 25, 0.5, 6.25],
  "opencode/qwen3.6-plus": [0.5, 3, 0.05, 0.625],
  "opencode/gemini-3.8-flash": [0.75, 3.75, 0.075, null],
  "opencode/gemini-3.6-flash": [0.75, 3.75, 0.075, null],
  "opencode/ring-2.6-1t-free": [0, 0, null, null],
  "opencode/ling-3.0-flash-fin-free": [0, 0, 0, null],
  "opencode/claude-opus-4-7": [5, 25, 0.5, 6.25],
  "opencode/gpt-6-luna": [0.1, 0.5, 0.01, 0.125],
  "opencode/gpt-5.1-codex-mini": [0.25, 2, 0.025, null],
  "opencode/kimi-k3": [3, 15, 0.3, 3],
  "opencode/claude-haiku-4-5": [1, 5, 0.1, 1.25],
  "opencode/glm-5-free": [0, 0, 0, null],
  "opencode/muse-spark-1.3": [1.25, 4.25, 0.15, null],
  "opencode/gpt-5.4-mini": [0.75, 4.5, 0.075, null],
  "opencode/gpt-5.2": [1.75, 14, 0.175, null],
  "opencode/ling-2.6-flash-free": [0, 0, null, null],
  "opencode/gemini-4-carbon": [4, 20, 0.2, null],
  "opencode/claude-sonnet-5": [2, 10, 0.2, 2.5],
  "opencode/gpt-5.6-terra": [2, 12, 0.2, 2.5],
  "opencode/gpt-6-sol": [2, 10, 0.2, 2.5],
  "opencode/grok-code": [0, 0, 0, 0],
  "opencode/nemotron-3-ultra-free": [0, 0, 0, null],
  "opencode/gemini-3.1-pro": [2, 12, 0.2, null],
  "opencode/gpt-5.4-nano": [0.2, 1.25, 0.02, null],
  "opencode/gpt-5.6-sol": [4, 20, 0.4, 5],
  "opencode/gpt-5.5-pro": [30, 180, 30, null],
  "opencode/gpt-5": [1.07, 8.5, 0.107, null],
  "opencode/glm-5.2": [1.4, 4.4, 0.26, null],
  "opencode/gpt-5.4": [2.5, 15, 0.25, null],
  "opencode/minimax-m2.5-free": [0, 0, 0, null],
  "opencode/gpt-6.1-sol": [2, 10, 0.1, 2.5],
  "opencode/nemotron-3.5-lightning-free": [0, 0, 0, null],
  "opencode/claude-haiku-5-5": [0.1, 0.5, 0.01, 0.125],
  "opencode/minimax-m2.1": [0.3, 1.2, 0.1, null],
  "opencode/minimax-m2.1-free": [0, 0, 0, null],
  "opencode/seaglass-alpha-free": [0, 0, 0, null],
  "opencode/beam-free": [0, 0, 0, null],
  "opencode/glm-4.7": [0.6, 2.2, 0.1, null],
  "opencode/glm-5.3-flash-free": [0, 0, 0, null],
  "opencode/qwen3.8-flash": [0.15, 0.47, 0.016, 0.2],
  "opencode/gpt-5.1": [1.07, 8.5, 0.107, null],
  "opencode/nemotron-3.5-super-vl-free": [0, 0, 0, null],
  "opencode/glm-4.7-free": [0, 0, 0, null],
  "opencode/claude-fable-5-2": [8, 40, 0.2, 10],
  "opencode/grok-4.6": [2, 6, 0.5, null],
  "opencode/gemini-4-argon": [4, 20, 0.2, null],
  "opencode/longcat-2.5-preview-free": [0, 0, 0, null],
  "opencode/gpt-5.1-codex": [1.07, 8.5, 0.107, null],
  "opencode/deepseek-v4-flash-free": [0, 0, 0, null],
  "opencode/gemini-3-flash": [0.5, 3, 0.05, null],
  "opencode/minimax-m3.1-flash-free": [0, 0, 0, null],
  "opencode/gpt-5-codex": [1.07, 8.5, 0.107, null],
  "opencode/ling-3.0-flash-free": [0, 0, 0, null],
  "opencode/deepseek-v4.1-flash-free": [0, 0, 0, null],
  "opencode/cat-jam-free": [0, 0, 0, null]
};

// service/prices.ts
var PLAN_ROUTES = new Map([
  ["minimax-coding-plan", "minimax"],
  ["minimax-cn-coding-plan", "minimax-cn"],
  ["zai-coding-plan", "zai"],
  ["claude-agent", "anthropic"]
]);
var EXACT = new Map;
var BARE = new Map;
for (const [key, price] of Object.entries(PRICES)) {
  const lower = key.toLowerCase();
  EXACT.set(lower, price);
  const tail = lower.slice(lower.lastIndexOf("/") + 1);
  if (!BARE.has(tail))
    BARE.set(tail, price);
}
var resolveListPrice = (provider, model) => {
  const id = model.trim().toLowerCase();
  if (!id)
    return null;
  const route = (provider ?? "").trim().toLowerCase();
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

// service/main.ts
var OPENCODE_URL = (process.env.OPENCHAMBER_OPENCODE_URL ?? "").replace(/\/+$/, "");
var opencodeHeaders = (accept) => ({
  Accept: accept,
  Authorization: `Bearer ${process.env.OPENCHAMBER_SERVICE_TOKEN ?? ""}`
});
var EVENT_TYPES2 = [
  "session.created",
  "session.text.delta",
  "session.text.ended",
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
  "session.step.started",
  "session.step.ended",
  "session.step.failed",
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
var WINDOW_MS = 1000;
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
var calibrate = (model, chars, generated) => {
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
  const fallback = path2.join(os2.tmpdir(), "openchamber-gauge-state.json");
  return dataDir ? [path2.join(dataDir, "state.json"), fallback] : [fallback];
};
var legacyStatePath = () => {
  if (process.env.OPENCHAMBER_GAUGE_STATE)
    return null;
  const entry = process.argv[1];
  return entry ? path2.join(path2.dirname(entry), ".gauge-state.json") : null;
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
      fs2.mkdirSync(path2.dirname(file), { recursive: true });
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
  const fallback = path2.join(os2.tmpdir(), "openchamber-gauge-timelines.json");
  return dataDir ? [path2.join(dataDir, "timelines.json"), fallback] : [fallback];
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
  const created = { id: sessionId, rates: new Map, firstAt: 0, lastAt: 0, seenAt: now };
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
var recordTimeline = (sessionId, at, tps) => {
  if (!sessionId || !Number.isFinite(at) || at <= 0)
    return;
  const timeline = timelineFor(sessionId);
  if (tps > 0 && Number.isFinite(tps)) {
    timeline.rates.set(Math.floor(at / TIMELINE_STEP_MS), Math.round(tps * 10) / 10);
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
      if (bucket <= cutoff)
        timeline.rates.delete(bucket);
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
      out[hash] = { last: Math.round(entry.last), r: pairs };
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
      timelines.set(hash, { id: "", rates, firstAt, lastAt, seenAt: lastAt });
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
    own[hash] = { first: pairs[0][0], last: Math.round(timeline.lastAt / 1000), r: pairs };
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
      fs2.mkdirSync(path2.dirname(file), { recursive: true });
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
    state.prefills.set(entry.kind, { total: entry.total, processed: entry.processed, timeMs: entry.timeMs, at: entry.observedAt });
    return;
  }
  if (entry.observedAt > track.at) {
    const processedDelta = entry.processed - track.processed;
    const ms = entry.timeMs - track.timeMs;
    if (processedDelta > 0 && ms > 0 && ms <= PREFILL_MAX_MS) {
      const rate = processedDelta / ms * 1000;
      if (Number.isFinite(rate) && rate > 0 && rate <= 1e5) {
        recordTimeline(state.sessionId, entry.observedAt, rate);
        state.samples.push({ at: entry.observedAt, chars: 0, kind: "prefill", tps: rate });
        if (state.samples.length > SAMPLE_LIMIT)
          state.samples.splice(0, state.samples.length - SAMPLE_LIMIT);
      }
    }
    track.processed = entry.processed;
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
var liveTtftMs = () => {
  const ttfts = [];
  for (const id of turnStepOrder) {
    const step = steps2.get(id);
    if (step && step.startObserved && step.firstCharAt !== null) {
      ttfts.push(Math.max(0, step.firstCharAt - step.startAt));
    }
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
      chars: 0,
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
var MAX_PLAUSIBLE_TOKENS_PER_SECOND = 5000;
var plausibleRate = (tokens, ms) => {
  if (!(ms >= 1))
    return null;
  const tps = tokens / (ms / 1000);
  return tps > MAX_PLAUSIBLE_TOKENS_PER_SECOND ? null : tps;
};
var generationStart = (step) => {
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
  const endRef = step.endAt ?? step.lastDeltaAt ?? step.startAt;
  const netMs = Math.max(0, endRef - genStart) - stepToolWithinMs(step, genStart, endRef);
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
    real,
    ttftMs: step.firstCharAt !== null ? Math.max(0, step.firstCharAt - step.startAt) : null
  };
};
var sumSteps = () => {
  let tokens = 0;
  let netMs = 0;
  let real = false;
  const ttfts = [];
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
    if (part.ttftMs !== null)
      ttfts.push(part.ttftMs);
  }
  if (!(netMs >= 1) || !(tokens > 0))
    return null;
  return {
    tokens,
    netMs,
    real,
    ttftMs: ttfts.length > 0 ? ttfts.reduce((a, b) => a + b, 0) / ttfts.length : null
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
  let entries = null;
  const key = sessionKey(activeSessionId);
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
    schedulePersist();
  }
};
var stepFigure = (step, now) => {
  if (step.engine)
    return { tps: step.engine.tps, tokens: step.engine.tokens, source: "engine" };
  if (!step.settled || !step.startObserved || step.endAt === null)
    return null;
  if (engineModels.has(step.model) && now - step.endAt < ENGINE_WAIT_MS)
    return null;
  const tokens = step.output + step.reasoning;
  if (!(tokens > 0))
    return null;
  const ms = step.endAt - step.startAt - stepToolWithinMs(step, step.startAt, step.endAt);
  const tps = plausibleRate(tokens, ms);
  return tps === null ? null : { tps, tokens, source: "tokens" };
};
var openStepEstimate = (step) => {
  if (!engineModels.has(step.model) || step.firstCharAt === null || step.lastDeltaAt === null)
    return null;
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
    const figure = step.endAt === null && !step.engine ? openStepEstimate(step) : stepFigure(step, now);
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
  let source = "tokens";
  let anyEngine = false;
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
    last = figure;
  }
  if (!last || !(ms >= 1))
    return null;
  if (anyEngine && last.source === "engine")
    source = "engine";
  return { average: { tps: tokens / (ms / 1000), tokens, source }, last };
};
var patchLastStep = (sessionId, endedAt, step) => {
  const state = sessionStates.get(sessionId);
  const turn = state?.lastTurn;
  if (!state || !turn || turn.endedAt !== endedAt || turn.lastStep?.source === "engine")
    return;
  const found = findEngineFigure(engineFigures(Date.now(), true), sessionKey(sessionId), step.model, step.startAt, step.endAt);
  if (!found)
    return;
  noteClaimed(found.id);
  noteEngineModel(step.model);
  turn.lastStep = { tps: found.tps, source: "engine" };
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
  if (sum || figures) {
    const turnCache = snapshotTurnCache();
    const writeMs = sum ? sum.netMs : 0;
    const average = figures?.average ?? null;
    lastTurn = {
      tokensPerSecond: average ? average.tps : sum.tokens / (sum.netMs / 1000),
      source: average ? average.source === "estimate" ? "estimate" : "tokens" : sum.real ? "tokens" : "estimate",
      tokens: average ? average.tokens : sum.tokens,
      activeMs: Math.round(writeMs),
      ttftMs: sum ? sum.ttftMs : null,
      hasReasoning: turnReasoningChars > 0 || [...steps2.values()].some((s) => s.reasoning > 0),
      endedAt: now,
      cache: turnCache,
      split: turnSplit(now, writeMs),
      askMs: Math.round(turnWaitMs),
      ...figures ? { lastStep: { tps: figures.last.tps, source: figures.last.source } } : {}
    };
    const lastId = [...turnStepOrder].reverse().find((id) => steps2.get(id)?.endAt !== null);
    const lastStep = lastId ? steps2.get(lastId) : undefined;
    if (activeSessionId && lastStep && !lastStep.engine && lastStep.endAt !== null) {
      const sessionId = activeSessionId;
      const span = { startAt: lastStep.startAt, endAt: lastStep.endAt, model: lastStep.model };
      for (const delay of [500, 2000, 5000]) {
        const timer = setTimeout(() => patchLastStep(sessionId, now, span), delay);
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
  calibrate(currentModel, messageChars.get(messageID) ?? 0, generated);
  const step = stepFor(messageID, now);
  step.output = output;
  step.reasoning = reasoning;
  step.settled = true;
  if (step.endAt === null)
    step.endAt = now;
  closeStepTool(step, now);
  claimEngineFigures(now);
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
    step.startAt = Math.min(step.startAt, startAt);
    step.startObserved = true;
    step.model = currentModel;
    step.provider = readString(readRecord(payload.model)?.providerID) || step.provider;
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
  const from = now - WINDOW_MS;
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
  const spanMs = Math.max(1, Math.min(WINDOW_MS, now - oldest));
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
var chatModelReading = () => {
  const id = chatModel || (currentModel !== "*" ? currentModel : null);
  if (!id)
    return null;
  return { id, name: modelDisplayName(id) };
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
      gauge: { ...gaugeWire(sessionIdsFor(requested), now), chatModel: chatModelReading() }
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
});
var shutdown = () => {
  flushPersist();
  flushTimelines();
  stopStream();
  server.close(() => process.exit(0));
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
