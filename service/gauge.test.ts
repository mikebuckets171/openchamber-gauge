// The parsers Gauge's own readings rely on. They read machine output and
// another program's files, so they are checked against the shapes those
// actually produce rather than against the service around them.
import { describe, expect, test } from 'bun:test';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, chmodSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseVmStat, parseSysctl, readEngineEntries, readLiveEntries, readProgressEntries, parseJobs, sessionKey } from './gauge';

// A real vm_stat read taken beside Activity Monitor's footer on 2026-12-05
// (Memory Used 45.36 GB at that moment).
const VM_STAT = `Mach Virtual Memory Statistics: (page size of 16384 bytes)
Pages free:                                    18139.
Pages active:                                 258282.
Pages inactive:                               255142.
Pages speculative:                              1456.
Pages throttled:                                   0.
Pages wired down:                            2200242.
Pages purgeable:                               33170.
File-backed pages:                            153588.
Anonymous pages:                              361292.
Pages stored in compressor:                   692948.
Pages occupied by compressor:                 351962.
`;
const MEMSIZE = 51539607552; // hw.memsize on this Mac: 48.00 GB

describe('vm_stat', () => {
  test('memory used is installed memory less free, speculative and file-backed pages', () => {
    // 51539607552 − (18139 + 1456 + 153588) × 16384 bytes
    expect(parseVmStat(VM_STAT, MEMSIZE)).toBe(MEMSIZE - (18139 + 1456 + 153588) * 16384);
  });

  test('the figure is Activity Monitor\'s, not app + wired + compressed, which reads 1.4 GiB lower', () => {
    const used = parseVmStat(VM_STAT, MEMSIZE) ?? 0;
    const appWiredCompressed = (361292 - 33170 + 2200242 + 351962) * 16384;
    const gib = (bytes: number) => bytes / 2 ** 30;
    // 45.36 GiB against Activity Monitor's 45.36 GB.
    expect(gib(used)).toBeCloseTo(45.36, 2);
    expect(gib(used) - gib(appWiredCompressed)).toBeGreaterThan(1.3);
  });

  test('a missing page size, count or memory size reads as no reading', () => {
    expect(parseVmStat('Pages free: 1.', MEMSIZE)).toBeNull();
    expect(parseVmStat('Mach Virtual Memory Statistics: (page size of 16384 bytes)\n', MEMSIZE)).toBeNull();
    expect(parseVmStat(VM_STAT, 0)).toBeNull();
    expect(parseVmStat('', MEMSIZE)).toBeNull();
  });

  test('a 4 KiB page size is read, not assumed away', () => {
    const text = 'Mach Virtual Memory Statistics: (page size of 4096 bytes)\n'
      + 'Pages free: 50.\nPages speculative: 10.\nFile-backed pages: 25.\n';
    expect(parseVmStat(text, 1_000_000)).toBe(1_000_000 - (50 + 10 + 25) * 4096);
  });
});

describe('sysctl', () => {
  test('pressure, memory size and swap are read', () => {
    const parsed = parseSysctl([
      'vm.swapusage: total = 6144.00M  used = 5063.88M  free = 1080.12M  (encrypted)',
      'kern.memorystatus_vm_pressure_level: 2',
      'hw.memsize: 51539607552',
    ].join('\n'));
    expect(parsed.pressure).toBe('warning');
    expect(parsed.totalBytes).toBe(51539607552);
    expect(parsed.swapUsedBytes).toBe(Math.round(5063.88 * 1024 ** 2));
  });

  test('levels 1 and 4 are normal and critical, anything else is unknown', () => {
    expect(parseSysctl('kern.memorystatus_vm_pressure_level: 1').pressure).toBe('normal');
    expect(parseSysctl('kern.memorystatus_vm_pressure_level: 4').pressure).toBe('critical');
    expect(parseSysctl('kern.memorystatus_vm_pressure_level: 3').pressure).toBeNull();
    expect(parseSysctl('').pressure).toBeNull();
  });
});

describe('prompt progress files', () => {
  const write = (dir: string, name: string, body: unknown): void => {
    writeFileSync(join(dir, name), typeof body === 'string' ? body : JSON.stringify(body), 'utf8');
  };

  test('a valid entry is read; the counters must agree', () => {
    const dir = mkdtempSync(join(tmpdir(), 'gauge-progress-'));
    try {
      const now = Date.now();
      write(dir, 'w.json', {
        schemaVersion: 1,
        writerID: 'w',
        updatedAtMs: now,
        expiresAtMs: now + 10_000,
        entries: [{
          requestID: 'r', sessionKey: 'abc', providerID: 'splash', endpointKey: 'e', modelKey: 'm',
          kind: 'primary', total: 100, cache: 20, processed: 40, timeMs: 500, observedAtMs: now, expiresAtMs: now + 10_000,
        }],
      });
      const entries = readProgressEntries(dir, now);
      expect(entries).toHaveLength(1);
      expect(entries[0]).toMatchObject({ sessionKey: 'abc', total: 100, cache: 20, processed: 40, timeMs: 500 });
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });

  test('an expired, malformed or impossible entry is skipped', () => {
    const dir = mkdtempSync(join(tmpdir(), 'gauge-progress-'));
    try {
      const now = Date.now();
      const entry = (over: Record<string, unknown> = {}) => ({
        requestID: 'r', sessionKey: 'abc', kind: 'primary', total: 100, cache: 20, processed: 40,
        timeMs: 500, observedAtMs: now, expiresAtMs: now + 10_000, ...over,
      });
      write(dir, 'expired.json', { schemaVersion: 1, expiresAtMs: now - 1, entries: [entry()] });
      write(dir, 'impossible.json', { schemaVersion: 1, expiresAtMs: now + 10_000, entries: [entry({ cache: 90, processed: 40 })] });
      write(dir, 'beyond.json', { schemaVersion: 1, expiresAtMs: now + 10_000, entries: [entry({ processed: 101 })] });
      write(dir, 'zero.json', { schemaVersion: 1, expiresAtMs: now + 10_000, entries: [entry({ total: 0 })] });
      write(dir, 'wrongversion.json', { schemaVersion: 2, expiresAtMs: now + 10_000, entries: [entry()] });
      write(dir, 'broken.json', '{not json');
      write(dir, '.hidden.json', { schemaVersion: 1, expiresAtMs: now + 10_000, entries: [entry()] });
      expect(readProgressEntries(dir, now)).toHaveLength(0);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });

  test('a missing directory reads as no progress, not an error', () => {
    expect(readProgressEntries(join(tmpdir(), 'gauge-progress-missing'), Date.now())).toEqual([]);
  });

  test('only a step\'s own call leaves an engine figure; a compaction is no step', () => {
    // A compaction is read just before the next step starts, inside that
    // step's claim window: taken as a figure, it went to that step, and each
    // step after it read the one before.
    const dir = mkdtempSync(join(tmpdir(), 'gauge-progress-'));
    try {
      const now = Date.now();
      const done = (requestID: string, kind: string, tps: number) => ({
        requestID, sessionKey: 'abc', providerID: 'splash', endpointKey: 'e', modelKey: 'm', kind,
        done: { tokens: 900, ms: 900 / tps * 1000, tps }, endedAtMs: now - 100, observedAtMs: now - 100, expiresAtMs: now + 14_000,
      });
      write(dir, 'w.json', {
        schemaVersion: 1, writerID: 'w', updatedAtMs: now, expiresAtMs: now + 15_000,
        entries: [done('c:done', 'compaction', 61), done('p:done', 'primary', 47.5), done('t:done', 'title', 80)],
      });
      const figures = readEngineEntries(dir, now);
      expect(figures).toHaveLength(1);
      expect(figures[0]).toMatchObject({ id: 'p:done', tps: 47.5, tokens: 900, sessionKey: 'abc', modelKey: 'm' });
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });
});

describe('the session key', () => {
  test('it is the helper\'s key for the same session', () => {
    // The helper hashes `gauge-session-v1\0<session id>`; the service must ask
    // for the same key or a prompt is never found.
    expect(sessionKey('ses_123')).toBe(sessionKey('ses_123'));
    expect(sessionKey('ses_123')).not.toBe(sessionKey('ses_124'));
    expect(sessionKey('ses_123')).toMatch(/^[a-f0-9]{64}$/);
  });
});

describe('ComfyUI jobs', () => {
  test('running and queued jobs are read; others are ignored', () => {
    const jobs = parseJobs({
      jobs: [
        { id: 'a', status: 'in_progress', create_time: 1_700_000_000_000 },
        { id: 'b', status: 'pending' },
        { id: 'c', status: 'completed' },
        { status: 'pending' },
      ],
    });
    expect(jobs).toHaveLength(3);
    expect(jobs?.[0].create_time).toBe(1_700_000_000_000);
    expect(jobs?.[1].create_time).toBeUndefined();
  });

  test('a body that is not a job list reads as no jobs', () => {
    expect(parseJobs(null)).toBeNull();
    expect(parseJobs({})).toBeNull();
    expect(parseJobs({ jobs: 'no' })).toBeNull();
  });
});

describe('live engine readings', () => {
  const write = (dir: string, name: string, body: unknown): void => {
    writeFileSync(join(dir, name), typeof body === 'string' ? body : JSON.stringify(body), 'utf8');
  };

  test('a fresh live entry is read; an expired or impossible one is skipped', () => {
    const dir = mkdtempSync(join(tmpdir(), 'gauge-live-'));
    try {
      const now = Date.now();
      const entry = (over: Record<string, unknown> = {}) => ({
        requestID: 'r:live', sessionKey: 'abc', modelKey: 'm', kind: 'live',
        tps: 46.2, tokens: 120, observedAtMs: now, expiresAtMs: now + 2_000, ...over,
      });
      write(dir, 'live.json', { schemaVersion: 1, expiresAtMs: now + 2_000, entries: [entry()] });
      write(dir, 'expired.json', { schemaVersion: 1, expiresAtMs: now + 2_000, entries: [entry({ expiresAtMs: now - 1 })] });
      write(dir, 'zero.json', { schemaVersion: 1, expiresAtMs: now + 2_000, entries: [entry({ tps: 0 })] });
      write(dir, 'huge.json', { schemaVersion: 1, expiresAtMs: now + 2_000, entries: [entry({ tps: 9_000 })] });
      write(dir, 'future.json', { schemaVersion: 1, expiresAtMs: now + 2_000, entries: [entry({ observedAtMs: now + 5_000 })] });
      const entries = readLiveEntries(dir, now);
      expect(entries).toHaveLength(1);
      expect(entries[0]).toMatchObject({ sessionKey: 'abc', modelKey: 'm', tps: 46.2, tokens: 120 });
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });
});
