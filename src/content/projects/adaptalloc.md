---
title: AdaptAlloc
summary: "A bandit-based router that picks the right detection model per input: 48% lower latency, about 35% less energy."
tags: [PyTorch, YOLOv8, RT-DETR, RL]
when: Feb – May 2026
order: 3
---

## What it does

A contextual-bandit model router for hardware-aware adaptive inference. For each input it picks which object detection model to run, instead of always running the heaviest one.

## Results

Compared with running RT-DETR alone:

- **48% lower latency**
- **About 35% less estimated energy**
- Competitive detection accuracy
