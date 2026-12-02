// What a step's tokens are worth at published list prices.
//
// This is not what the provider billed: a subscription bills nothing per token,
// and Gauge reports that as "billed" next to the value. The list prices come
// from `shared/price-book.ts`, a snapshot renewed each release by
// scripts/sync-prices.mjs. Nothing here reaches the network.

import { PRICES } from '../shared/price-book';

/** [input, output, cache read, cache write], USD per million tokens. */
export type ListPrice = readonly [number, number, number | null, number | null];

/**
 * Routes that bill a subscription or a sign-in rather than tokens. What their
 * models would have cost is their native provider's list price, not the zero
 * the route itself reports.
 */
const PLAN_ROUTES = new Map<string, string>([
  ['minimax-coding-plan', 'minimax'],
  ['minimax-cn-coding-plan', 'minimax-cn'],
  ['zai-coding-plan', 'zai'],
  ['claude-agent', 'anthropic'],
]);

/** `provider/model` (lower case) to its price. */
const EXACT = new Map<string, ListPrice>();
/** A bare model name to the first provider in the book that lists it. */
const BARE = new Map<string, ListPrice>();
for (const [key, price] of Object.entries(PRICES)) {
  const lower = key.toLowerCase();
  EXACT.set(lower, price);
  const tail = lower.slice(lower.lastIndexOf('/') + 1);
  // The book lists native providers first, so the first name seen is the native price.
  if (!BARE.has(tail)) BARE.set(tail, price);
}

/**
 * The list price of one model, or null when no published price is known.
 *
 * The ladder, first hit wins: a subscription route is valued at its native
 * provider's entry for the model; any other route is looked up under its own
 * name; and failing both, the model's name is taken from the first native
 * provider that lists it. A local engine's model is none of these, so it has
 * no published price, and the page says so rather than guess.
 */
export const resolveListPrice = (provider: string | null, model: string): ListPrice | null => {
  const id = model.trim().toLowerCase();
  if (!id) return null;
  const route = (provider ?? '').trim().toLowerCase();
  const native = PLAN_ROUTES.get(route);
  const exact = native !== undefined
    ? EXACT.get(`${native}/${id}`)
    : route ? EXACT.get(`${route}/${id}`) : undefined;
  if (exact) return exact;
  return BARE.get(id.slice(id.lastIndexOf('/') + 1)) ?? null;
};

/** One step's provider usage, the part of it a price applies to. */
export type TokenUse = {
  /** Prompt tokens billed without a cache hit. */
  input: number;
  cacheRead: number;
  cacheWrite: number;
  output: number;
  reasoning: number;
};

/**
 * What the tokens cost at list price, in USD. Reasoning is billed as output.
 * Cached tokens a catalogue gives no cache price for are charged at the input
 * price, the conservative reading.
 */
export const listValue = (price: ListPrice, use: TokenUse): number => {
  const [input, output, read, write] = price;
  return (
    use.input * input
    + use.cacheRead * (read ?? input)
    + use.cacheWrite * (write ?? input)
    + (use.output + use.reasoning) * output
  ) / 1_000_000;
};
