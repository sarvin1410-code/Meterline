# Meterline – Pricing Sources

## 1. Purpose

This document lists the official pricing references for the AI model providers included in Meterline.

All model prices should be expressed in USD per one million tokens unless otherwise stated.

## 2. Official Provider Pricing References

| Provider | Official pricing documentation |
|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing |
| Anthropic | https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral AI | https://mistral.ai/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing |
| Groq | https://console.groq.com/docs/models |

## 3. Pricing Methodology

Meterline uses input and output token prices to estimate monthly workload costs.

The basic calculation is:

Monthly Input Cost =
(Requests per Month × Average Input Tokens per Request × Input Price per Million Tokens) / 1,000,000

Monthly Output Cost =
(Requests per Month × Average Output Tokens per Request × Output Price per Million Tokens) / 1,000,000

Estimated Monthly Cost = Monthly Input Cost + Monthly Output Cost

## 4. Pricing Verification

Pricing information must be checked against the provider's official documentation before being treated as current.

Prices can change depending on:
- Model version
- Input and output token rates
- Cached input pricing
- Batch processing rates
- Context window
- Provider-specific conditions

## 5. Important Limitations

This project is a cost estimation prototype.

The displayed estimates should not be treated as guaranteed provider invoices.

The current implementation does not establish that all provider-specific caching and batch discounts are included in the calculations.

## 6. Last Reviewed

Pricing reference links reviewed: 20 December 2026.

Individual model prices and effective dates must be verified against the corresponding official provider documentation before submission.