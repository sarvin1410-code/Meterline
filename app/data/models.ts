
export type AIModel = {
  provider: string;
  name: string;
  modelId: string;
  tier: "flagship" | "mid-tier" | "smallest";
  inputPrice: number;
  outputPrice: number;
  pricingDate: string;
};

// Standard USD prices per 1 million tokens.
// Prices checked on 2026-12-20.
export const models: AIModel[] = [
  // OPENAI
  {
    provider: "OpenAI",
    name: "GPT-6.3 Astra",
    modelId: "gpt-6.3-astra",
    tier: "flagship",
    inputPrice: 8,
    outputPrice: 40,
    pricingDate: "2026-12-20",
  },
  {
    provider: "OpenAI",
    name: "GPT-6.1 Terra",
    modelId: "gpt-6.1-terra",
    tier: "mid-tier",
    inputPrice: 1,
    outputPrice: 5,
    pricingDate: "2026-12-20",
  },
  {
    provider: "OpenAI",
    name: "GPT-6 Luna",
    modelId: "gpt-6-luna",
    tier: "smallest",
    inputPrice: 0.1,
    outputPrice: 0.5,
    pricingDate: "2026-12-20",
  },

  // ANTHROPIC
  {
    provider: "Anthropic",
    name: "Claude Fable 5.2",
    modelId: "claude-fable-5-2",
    tier: "flagship",
    inputPrice: 8,
    outputPrice: 40,
    pricingDate: "2026-12-20",
  },
  {
    provider: "Anthropic",
    name: "Claude Sonnet 5.5",
    modelId: "claude-sonnet-5-5",
    tier: "mid-tier",
    inputPrice: 2,
    outputPrice: 10,
    pricingDate: "2026-12-20",
  },
  {
    provider: "Anthropic",
    name: "Claude Haiku 5.5",
    modelId: "claude-haiku-5-5",
    tier: "smallest",
    inputPrice: 0.1,
    outputPrice: 0.5,
    pricingDate: "2026-12-20",
  },

  // GOOGLE
  {
    provider: "Google",
    name: "Gemini 4 Carbon",
    modelId: "gemini-4-carbon",
    tier: "flagship",
    inputPrice: 4,
    outputPrice: 20,
    pricingDate: "2026-12-20",
  },
  {
    provider: "Google",
    name: "Gemini 4 Neon",
    modelId: "gemini-4-neon",
    tier: "flagship",
    inputPrice: 3,
    outputPrice: 15,
    pricingDate: "2026-12-20",
  },
  {
    provider: "Google",
    name: "Gemini 4 Hydrogen",
    modelId: "gemini-4-hydrogen",
    tier: "mid-tier",
    inputPrice: 1.5,
    outputPrice: 7.5,
    pricingDate: "2026-12-20",
  },
  {
    provider: "Google",
    name: "Gemini 3.8 Flash",
    modelId: "gemini-3.8-flash",
    tier: "smallest",
    inputPrice: 0.75,
    outputPrice: 3.75,
    pricingDate: "2026-12-20",
  },

  // MISTRAL
  {
    provider: "Mistral",
    name: "Mistral Large 4",
    modelId: "mistral-large-4-0",
    tier: "flagship",
    inputPrice: 0.7,
    outputPrice: 2.1,
    pricingDate: "2026-12-20",
  },
  {
    provider: "Mistral",
    name: "Mistral Small 4",
    modelId: "mistral-small-2603",
    tier: "mid-tier",
    inputPrice: 0.15,
    outputPrice: 0.6,
    pricingDate: "2026-12-20",
  },
  {
    provider: "Mistral",
    name: "ministral-3b-2512",
    modelId: "ministral-3b-2512",
    
    tier: "smallest",
    inputPrice: 0.1,
    outputPrice: 0.1,
    pricingDate: "2026-12-20",
  },

  // DEEPSEEK
  {
    provider: "DeepSeek",
    name: "DeepSeek V4 Pro",
    modelId: "deepseek-v4-pro",
    tier: "flagship",
    inputPrice: 1.32,
    outputPrice: 3.96,
    pricingDate: "2026-12-20",
  },
  {
    provider: "DeepSeek",
    name: "DeepSeek V4.1 Flash",
    modelId: "deepseek-flash",
    tier: "smallest",
    inputPrice: 0.3,
    outputPrice: 1.2,
    pricingDate: "2026-12-20",
  },

  // GROQ - HOSTED OPEN-WEIGHT MODELS
  {
    provider: "Groq",
    name: "GPT-OSS 120B",
    modelId: "openai/gpt-oss-120b",
    tier: "flagship",
    inputPrice: 0.33,
    outputPrice: 0.71,
    pricingDate: "2026-12-20",
  },
  {
    provider: "Groq",
    name: "GPT-OSS 20B",
    modelId: "openai/gpt-oss-20b",
    tier: "smallest",
    inputPrice: 0.17,
    outputPrice: 0.36,
    pricingDate: "2026-12-20",
  },
];
