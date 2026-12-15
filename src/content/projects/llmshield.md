---
title: LLMShield
summary: "A security proxy for LLM APIs that blocks prompt injection, token stuffing and cost-amplification attacks."
tags: [FastAPI, Gemini, OpenTelemetry]
when: NexHacks 2025, CMU
order: 4
---

## What it does

A multi-layer security proxy that sits in front of LLM APIs and defends against token stuffing, prompt injection and cost-amplification attacks. Built at NexHacks 2025 at CMU.

## The layers

- Identity fingerprinting
- Entropy-based anomaly detection
- An LLM judge
- Adaptive compression
