---
title: "Avoid Blurp: DQN pre-training and PPO fine-tuning"
order: 1
period: "2026 · KNU Advanced RL Competition, Round 1"
summary: "An agent that survives a rain of ballistic projectiles by computing where they will land and letting a network decide what to do about it."
tags:
  - "Reinforcement Learning"
  - "DQN"
  - "PPO"
code: "https://github.com/tjdqls0508/Reinforcement-Learning/tree/main/1_avoid_blurp"
---

The agent moves and jumps along the ground while projectiles fall on ballistic arcs. The score is how long it survives.

## Approach

* **The future of each projectile can be computed.** From the observed velocities and gravity, the agent reproduces each trajectory 2 to 4 seconds ahead, frame by frame, the same way the environment does. The result becomes a space-time danger map: which cells are dangerous, and when.
* **The network makes every decision.** The maps and a set of summary numbers are the network's input. There is no rule-based dodging.
* **Two training stages.** A Double/Dueling DQN is trained first. Its advantage head is then converted into policy logits, and training continues with PPO. Moving to PPO removed a failure where the Q-values of rarely used actions (jumps) were overestimated and picked by argmax.

## Result

Over 60 evaluation episodes the final model survives 90.1 seconds on average (median 94.5). For comparison, the best DQN-only model averaged 62.2 seconds and an early PPO checkpoint 68.6.
