---
title: Verifiers that know when they're unsure
summary: "Checks whether an autonomous GUI agent really finished its task, using state diffs, LLM judges and counterfactual replay."
tags: [AI agents, LLM evaluation, RL]
when: Sep 2026 – now
order: 1
---

## What it does

A hybrid verification framework for autonomous GUI agents. It checks three things: whether the agent actually reached its goal, whether it caused side effects it shouldn't have, and whether it broke the process along the way.

## How it works

- **Deterministic state-diff checks** compare the app's state before and after the agent acted.
- **LLM judges** handle the cases that rules can't express.
- **Counterfactual action replay** re-runs actions to see whether the result really depended on them.
