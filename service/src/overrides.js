// Token Meter's optional local price overrides, read once on startup.
import { readFileSync } from 'node:fs';
import path from 'node:path';

const RATES = ['cacheRead', 'cacheWrite', 'input', 'output'];

/**
 * Read and validate the override map. Never throws: a missing file is normal,
 * and a broken one must not stop the meter from showing published prices.
 */
export function loadPriceOverrides({ dataDir, log = () => {} } = {}) {
  if (!dataDir) return {};
  const file = path.join(dataDir, 'price-overrides.json');
  let text;
  try {
    text = readFileSync(file, 'utf8');
  } catch (error) {
    if (error?.code !== 'ENOENT') log(`token-meter: could not read ${file}: ${error?.message ?? error}`);
    return {};
  }
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (error) {
    log(`token-meter: ${file} is not JSON: ${error.message}`);
    return {};
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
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
      log(`token-meter: override "${key}" needs finite non-negative ${bad.join(', ')}; ignored`);
      continue;
    }
    overrides[key] = {
      cacheRead: value.cacheRead,
      cacheWrite: value.cacheWrite,
      input: value.input,
      output: value.output,
    };
  }
  const count = Object.keys(overrides).length;
  if (count) log(`token-meter: ${count} price override${count === 1 ? '' : 's'} from ${file}`);
  return overrides;
}
