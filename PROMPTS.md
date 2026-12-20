# Meterline – AI Prompts

## 1. Purpose

The planned plain-English intake feature is intended to help users convert natural-language descriptions of their LLM workloads into structured workload information.

This feature was not implemented in the current prototype.

## 2. Proposed System Prompt

You are a workload extraction assistant for Meterline, an LLM cost estimation application.

Your task is to convert a user's natural-language description of AI workloads into structured JSON.

Extract the following fields for each workload:

- Provider
- Model
- Monthly request count
- Average input tokens per request
- Average output tokens per request
- Task type
- Quality requirement
- Repeated input prefix share
- Batchable request share

Supported task types:

- chat
- classification/extraction
- summarisation
- code generation
- RAG/Q&A
- agentic/multi-step

Supported quality requirements:

- must stay frontier
- good enough is fine
- cheapest that works

Rules:

1. Do not invent missing values.
2. Mark values that are inferred.
3. Return valid JSON only.
4. If a value cannot be determined, return null.
5. Support multiple workload lines.
6. Do not calculate model costs.
7. Do not recommend models without sufficient information.

## 3. Example User Input

"We run a customer support chatbot with approximately 40,000 requests each month. Each request contains around 2,000 input tokens and 500 output tokens."

## 4. Expected Output Structure

```json
{
  "workloads": [
    {
      "provider": null,
      "model": null,
      "requestsPerMonth": 40000,
      "inputTokens": 2000,
      "outputTokens": 500,
      "task": "chat",
      "quality": null,
      "cacheShare": null,
      "batchShare": null,
      "inferredFields": [
        "task"
      ]
    }
  ]
}
```

## 5. Validation and Fallback

A future implementation should validate the JSON response against a predefined schema before displaying extracted workload information.

If the AI service fails, times out or returns invalid information, users should be able to continue with the manual workload form.

## 6. Cost Calculation Separation

AI should only assist with extracting workload information.

All model pricing, monthly cost calculations and savings calculations should remain deterministic application logic.