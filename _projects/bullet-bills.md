---
title: "Bullet Bills: discrete MPO with a distributional critic"
order: 2
period: "2026 · KNU Advanced RL Competition, Round 2"
summary: "A continuous-control survival task solved by discretizing the action space and training MPO with a truncated quantile critic."
tags:
  - "Reinforcement Learning"
  - "MPO"
  - "TQC"
code: "https://github.com/tjdqls0508/Reinforcement-Learning/tree/main/2_bullet_bills"
---

The agent has to survive 180 seconds on a platform stage while bullets enter from both sides.

## Approach

* **Actions.** The continuous action (move, jump) is approximated by 35 discrete actions: 7 movement levels by 5 jump levels.
* **Algorithm.** Discrete-action MPO, with an exact non-parametric E-step over all 35 actions and a KL trust region in the M-step. The critic is TQC: two networks of 25 quantiles each, with the top quantiles truncated to limit overestimation, and 5-step returns.
* **Input features.** Alongside the raw state, the network receives a one-second survival prediction for every action and a danger grid over future steps and positions. Both are computed from the current observation with the same physics rules the environment uses. The network still chooses every action.
* **Training efficiency.** Left-right mirroring as data augmentation, and late starts that replay a long-surviving episode so training can begin from the harder second half.

## Result

The submitted model is a snapshot from about 12 million steps, which averaged 147 seconds of survival over 60 episodes. Later snapshots scored lower (132 seconds at 21 million steps, 129 at 29 million), so the earlier one was submitted.
