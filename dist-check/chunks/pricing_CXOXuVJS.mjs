const PRICES_CHECKED = /* @__PURE__ */ new Date("2026-11-06");
const SOURCES = {
  prices: "https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing",
  billing: "https://docs.github.com/en/copilot/concepts/billing-and-usage/organizations-and-enterprises/billing",
  reports: "https://docs.github.com/en/billing/reference/billing-reports"
};
const PLAN = {
  usdPerCredit: 0.01,
  businessCredits: 1900,
  enterpriseCredits: 3900,
  /** Auto model selection, paid plans, in Copilot Chat and the cloud agent. */
  autoDiscount: 0.1
};
const L = (over, r) => ({ over, ...r });
const MODELS = [
  { name: "GPT-6 Luna", provider: "OpenAI", tier: "Lightweight", in: 0.1, cached: 0.01, write: 0.125, out: 0.5, long: L(272e3, { in: 0.2, cached: 0.02, write: 0.25, out: 0.75 }) },
  { name: "GPT-5.4 nano", provider: "OpenAI", tier: "Lightweight", in: 0.2, cached: 0.02, out: 1.25 },
  { name: "GPT-5.6 Luna", provider: "OpenAI", tier: "Lightweight", in: 0.2, cached: 0.02, write: 0.25, out: 1.2, long: L(2e5, { in: 0.4, cached: 0.04, write: 0.5, out: 1.8 }) },
  { name: "GPT-6.1 Terra", provider: "OpenAI", tier: "Versatile", in: 1, cached: 0.05, write: 1.25, out: 5, long: L(272e3, { in: 2, cached: 0.1, write: 2.5, out: 7.5 }) },
  { name: "GPT-5.3-Codex", provider: "OpenAI", tier: "Powerful", in: 1.75, cached: 0.175, out: 14 },
  { name: "GPT-5.6 Terra", provider: "OpenAI", tier: "Versatile", in: 2, cached: 0.2, write: 2.5, out: 12, long: L(272e3, { in: 4, cached: 0.4, write: 5, out: 18 }) },
  { name: "GPT-6 Sol", provider: "OpenAI", tier: "Powerful", in: 2, cached: 0.2, write: 2.5, out: 10, long: L(272e3, { in: 4, cached: 0.4, write: 5, out: 15 }) },
  { name: "GPT-6.1 Sol", provider: "OpenAI", tier: "Powerful", in: 2, cached: 0.1, write: 2.5, out: 10, long: L(272e3, { in: 4, cached: 0.2, write: 5, out: 15 }), note: "GitHub’s suggested replacement for GPT-5.5" },
  { name: "GPT-5.6 Sol", provider: "OpenAI", tier: "Powerful", in: 4, cached: 0.4, write: 5, out: 20, long: L(272e3, { in: 8, cached: 0.8, write: 10, out: 30 }) },
  { name: "GPT-6 Astra", provider: "OpenAI", tier: "Powerful", in: 10, cached: 1, write: 12.5, out: 50, long: L(272e3, { in: 20, cached: 2, write: 25, out: 75 }) },
  { name: "Claude Haiku 5.5", provider: "Anthropic", tier: "Lightweight", in: 0.1, cached: 0.01, write: 0.125, out: 0.5, long: L(1e5, { in: 0.5, cached: 0.05, write: 0.625, out: 2.5 }) },
  { name: "Claude Haiku 4.5", provider: "Anthropic", tier: "Versatile", in: 1, cached: 0.1, write: 1.25, out: 5 },
  { name: "Claude Sonnet 5.5", provider: "Anthropic", tier: "Versatile", in: 2, cached: 0.1, write: 2.5, out: 10 },
  { name: "Claude Sonnet 5", provider: "Anthropic", tier: "Versatile", in: 2, cached: 0.2, write: 2.5, out: 10 },
  { name: "Claude Sonnet 4.6", provider: "Anthropic", tier: "Versatile", in: 3, cached: 0.3, write: 3.75, out: 15 },
  { name: "Claude Sonnet 4", provider: "Anthropic", tier: "Versatile", in: 3, cached: 0.3, write: 3.75, out: 15 },
  { name: "Claude Opus 5.5", provider: "Anthropic", tier: "Powerful", in: 4, cached: 0.2, write: 5, out: 20 },
  { name: "Claude Opus 5", provider: "Anthropic", tier: "Powerful", in: 5, cached: 0.5, write: 6.25, out: 25 },
  { name: "Claude Opus 4.8", provider: "Anthropic", tier: "Powerful", in: 5, cached: 0.5, write: 6.25, out: 25 },
  { name: "Claude Opus 4.8 (fast mode)", provider: "Anthropic", tier: "Powerful", in: 10, cached: 1, write: 12.5, out: 50, note: "Preview" },
  { name: "Claude Fable 5", provider: "Anthropic", tier: "Powerful", in: 10, cached: 1, write: 12.5, out: 50 },
  { name: "Claude Fable 5.1", provider: "Anthropic", tier: "Powerful", in: 10, cached: 0.25, write: 12.5, out: 50 },
  { name: "Gemini 3.8 Flash", provider: "Google", tier: "Versatile", in: 0.75, cached: 0.075, out: 3.75, note: "Promotional price until 31 Dec 2026" },
  { name: "Gemini 4 Argon", provider: "Google", tier: "Powerful", in: 2, cached: 0.1, out: 10, note: "Promotional price until 1 Dec 2026" },
  { name: "MAI-Code-1.1-Flash", provider: "Microsoft", tier: "Lightweight", in: 0.2, cached: 0.02, out: 1.2 },
  { name: "Grok 4.5", provider: "xAI", tier: "Versatile", in: 2, cached: 0.5, out: 6, long: L(2e5, { in: 4, cached: 1, out: 12 }) },
  { name: "Grok 4.6", provider: "xAI", tier: "Versatile", in: 2, cached: 0.5, out: 6, long: L(2e5, { in: 4, cached: 1, out: 12 }) },
  { name: "Grok 4.7", provider: "xAI", tier: "Versatile", in: 2, cached: 0.5, out: 6, long: L(2e5, { in: 4, cached: 1, out: 12 }) },
  { name: "Kimi K3", provider: "Moonshot AI", tier: "Powerful", in: 3, cached: 0.3, out: 15 }
];
const modelSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const creditsOf = (m, calls) => calls.reduce((sum, c) => {
  const r = m.long && c.input > m.long.over ? m.long : m;
  const cached = Math.round(c.input * (c.cached ?? 0));
  return sum + ((c.input - cached) * r.in + cached * r.cached + c.out * r.out) / 1e6 / PLAN.usdPerCredit;
}, 0);
const CHAT_REQUEST = [{ input: 8500, out: 800 }];
const DEFAULT_MODEL = "Claude Sonnet 5.5";
const fmtDate = (d) => d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export { CHAT_REQUEST as C, DEFAULT_MODEL as D, MODELS as M, PRICES_CHECKED as P, SOURCES as S, PLAN as a, creditsOf as c, fmtDate as f, modelSlug as m };
