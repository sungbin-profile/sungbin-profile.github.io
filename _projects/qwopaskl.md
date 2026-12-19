---
title: "QWOPASKL: learning to run a hurdle race"
order: 3
period: "2026 · KNU Advanced RL Competition, Round 3"
summary: "A PPO agent that controls eight joint keys to run 100 metres over five hurdles in wind, finishing 94% of races."
tags:
  - "Reinforcement Learning"
  - "PPO"
  - "Imitation"
code: "https://github.com/tjdqls0508/Reinforcement-Learning/tree/main/3_qwopaskl"
---

A physics-based runner is controlled through eight keys and has to cover 100 metres with five hurdles and wind inside a 120-second limit.

## Approach

* **Halving the action space.** The eight keys only move joints through the difference within each key pair, so the policy outputs four values and they are expanded into eight key strengths.
* **Remembering hurdles.** Hurdles are only briefly visible in screen coordinates. A small memory converts them into "metres ahead of my body" and keeps them available to the policy.
* **Imitation, then no imitation.** One stride of reference motion was labelled by hand from video and stored as Fourier coefficients. Following it earns reward early in training; the weight is annealed down and is zero in the final stage.
* **Asymmetric actor-critic.** The value function additionally sees true hurdle and foot positions. The policy sees only the official observation.
* **Staged curriculum.** Running, then clearing hurdles, then falling less, then speed: about 25 resumed runs, roughly 470 million steps in total.

## Result

Over 600 evaluation episodes the main model finishes 94.2% of races with an average time of 57.93 seconds.
