# Meterline – Model Quality Tiers

## 1. Purpose

This document describes the quality-tier approach used to compare AI models in Meterline.

The goal is to help users explore lower-cost models while considering their workload requirements.

## 2. Quality Tier Definitions

### Flagship
Models intended for demanding workloads that require stronger reasoning, complex problem-solving or advanced generation.

### Mid-Tier
Models intended for workloads that need a balance between capability, speed and cost.

### Smallest
Smaller or more economical models intended for simpler tasks such as classification, extraction and straightforward summarisation.

## 3. Task Categories

Models should be evaluated against the following task types:

- Chat
- Classification and extraction
- Summarisation
- Code generation
- RAG and question answering
- Agentic and multi-step tasks

A model's suitability may differ across task categories.

## 4. Evaluation Approach

Model placement should be supported by public benchmarks, independent leaderboards or official provider documentation.

Relevant evaluation considerations include:

- Reasoning performance
- Coding performance
- Instruction following
- Accuracy
- Response latency
- Cost per token

## 5. Recommendation Principles

- Users who must stay frontier should only receive suitable high-capability options.
- Users who accept good-enough quality may consider mid-tier alternatives.
- Users who prefer the lowest cost may consider smaller models where task quality remains acceptable.

## 6. Limitations

The current model catalogue includes tier labels for comparison purposes.

A complete benchmark-backed, task-specific evaluation of every listed model has not yet been established. Tier labels should therefore be treated as preliminary rather than independently verified quality rankings.

## 7. Future Improvements

- Add benchmark references for each model.
- Evaluate model suitability separately for each task.
- Review model tiers whenever providers release new models.
- Include latency and quality trade-offs in recommendations.