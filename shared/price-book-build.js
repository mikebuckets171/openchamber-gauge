// Development only. Both surfaces and the 1.x service routes use the same
// bundled snapshot. Preserve native-provider order for bare model names.

export const PRICE_SOURCE = 'https://models.dev/api.json';

export const PROVIDERS = {
  anthropic: { name: 'Anthropic', source: 'Anthropic list' },
  openai: { name: 'OpenAI', source: 'OpenAI list' },
  google: { name: 'Google', source: 'Google list' },
  deepseek: { name: 'DeepSeek', source: 'DeepSeek list' },
  minimax: { name: 'MiniMax', source: 'MiniMax list' },
  'minimax-cn': { name: 'MiniMax CN', source: 'MiniMax CN list' },
  moonshotai: { name: 'Moonshot AI', source: 'Moonshot AI list' },
  'moonshotai-cn': { name: 'Moonshot AI CN', source: 'Moonshot AI CN list' },
  alibaba: { name: 'Alibaba', source: 'Alibaba list' },
  'alibaba-cn': { name: 'Alibaba CN', source: 'Alibaba CN list' },
  mistral: { name: 'Mistral', source: 'Mistral list' },
  xai: { name: 'xAI', source: 'xAI list' },
  zhipuai: { name: 'Zhipu AI', source: 'Zhipu AI list' },
  zai: { name: 'Z.AI', source: 'Z.AI list' },
  cohere: { name: 'Cohere', source: 'Cohere list' },
  groq: { name: 'Groq', source: 'Groq list' },
  cerebras: { name: 'Cerebras', source: 'Cerebras list' },
  openrouter: { name: 'OpenRouter', source: 'OpenRouter list' },
  opencode: { name: 'OpenCode Zen', source: 'OpenCode Zen list' },
  'opencode-go': { name: 'OpenCode Go', source: 'OpenCode Go card' },
  commandcode: { name: 'Command Code', source: 'Command Code list' },
};

// Static: how an OpenCode provider or model name reaches a card.
export const ALIASES = {
  providers: {
    'antigravity-acp': 'google',
    'claude-agent': 'anthropic',
    'minimax-coding-plan': 'minimax',
    'minimax-cn-coding-plan': 'minimax-cn',
    'zai-coding-plan': 'zai',
    'command-code': 'commandcode',
    commandcode: 'commandcode',
    deepseek: 'deepseek',
    google: 'google',
    openai: 'openai',
    opencode: 'opencode',
    'opencode-go': 'opencode-go',
  },
  models: {
    'claude-agent': {
      fable: 'claude-fable-5-2',
      haiku: 'claude-haiku-5-5',
      opus: 'claude-opus-5-5',
      sonnet: 'claude-sonnet-5-5',
    },
  },
  labs: {
    commandcode: { 'claude-': 'anthropic', 'gpt-': 'openai' },
  },
};

const valid = (value) => Number.isFinite(value) && value >= 0;

function tierCost(raw) {
  return {
    cacheRead: valid(raw.cache_read) ? raw.cache_read : raw.input,
    cacheWrite: valid(raw.cache_write) ? raw.cache_write : raw.input,
    input: raw.input,
    output: raw.output,
  };
}

function modelCard(id, raw) {
  const cost = raw?.cost;
  if (!cost || !valid(cost.input) || !valid(cost.output)) return null;
  const tiers = [];
  for (const tier of Array.isArray(cost.tiers) ? cost.tiers : []) {
    const minContext = tier?.tier?.size;
    if (tier?.tier?.type !== 'context' || !valid(minContext) || !valid(tier.input) || !valid(tier.output)) continue;
    tiers.push({ cost: tierCost(tier), minContext });
  }
  tiers.sort((a, b) => a.minContext - b.minContext);
  const card = {
    cost: tierCost(cost),
    name: raw.name ?? id,
    tiers,
  };
  if (typeof raw.release_date === 'string') card.release = raw.release_date;
  return card;
}

/** Build a validated price book from a models.dev API payload. */
export function buildPriceBook(api, checkedAt) {
  const providers = {};
  for (const id of Object.keys(PROVIDERS)) {
    const upstream = api?.[id]?.models;
    if (!upstream || typeof upstream !== 'object') throw new Error(`models.dev has no provider "${id}"`);
    const models = {};
    for (const modelId of Object.keys(upstream).sort()) {
      const card = modelCard(modelId, upstream[modelId]);
      if (card) models[modelId] = card;
    }
    if (!Object.keys(models).length) throw new Error(`provider "${id}" produced no priced model`);
    providers[id] = { ...PROVIDERS[id], models };
  }
  return {
    aliases: ALIASES,
    checkedAt,
    currency: 'USD',
    providers,
    version: 1,
  };
}
