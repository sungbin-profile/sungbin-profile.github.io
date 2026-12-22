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
# 아래는 한국어 모드에서 보이는 문구입니다. 지우면 영어가 그대로 나옵니다.
title_ko: "Avoid Blurp: DQN 사전학습과 PPO 미세조정"
period_ko: "2026 · 강원대 고급 강화학습 경진대회 1라운드"
summary_ko: "쏟아지는 포물선 발사체의 낙하 지점을 계산하고, 어떻게 피할지는 신경망이 결정하게 해서 살아남는 에이전트."
body_ko: |
  에이전트는 바닥 위를 좌우로 움직이고 점프하며, 발사체는 포물선을 그리며 떨어집니다. 점수는 생존 시간입니다.

  ## 접근

  * **발사체의 미래는 계산할 수 있습니다.** 관측한 속도와 중력으로 각 발사체의 궤적을 2~4초 앞까지, 환경과 같은 방식으로 프레임 단위로 재현합니다. 그 결과가 어느 칸이 언제 위험한지를 담은 시공간 위험 지도입니다.
  * **모든 결정은 신경망이 내립니다.** 위험 지도와 요약 수치들이 신경망의 입력입니다. 규칙 기반 회피는 없습니다.
  * **두 단계 학습.** 먼저 Double/Dueling DQN을 학습시킵니다. 그다음 advantage 헤드를 정책 logit으로 바꿔 PPO로 학습을 이어 갑니다. PPO로 넘어가면서, 드물게 쓰이는 행동(점프)의 Q값이 과대평가되어 argmax로 선택되던 문제가 사라졌습니다.

  ## 결과

  평가 60회에서 최종 모델의 평균 생존 시간은 90.1초(중앙값 94.5초)입니다. 비교하면 DQN만 쓴 최고 모델은 평균 62.2초, 초기 PPO 체크포인트는 68.6초였습니다.
---

The agent moves and jumps along the ground while projectiles fall on ballistic arcs. The score is how long it survives.

## Approach

* **The future of each projectile can be computed.** From the observed velocities and gravity, the agent reproduces each trajectory 2 to 4 seconds ahead, frame by frame, the same way the environment does. The result becomes a space-time danger map: which cells are dangerous, and when.
* **The network makes every decision.** The maps and a set of summary numbers are the network's input. There is no rule-based dodging.
* **Two training stages.** A Double/Dueling DQN is trained first. Its advantage head is then converted into policy logits, and training continues with PPO. Moving to PPO removed a failure where the Q-values of rarely used actions (jumps) were overestimated and picked by argmax.

## Result

Over 60 evaluation episodes the final model survives 90.1 seconds on average (median 94.5). For comparison, the best DQN-only model averaged 62.2 seconds and an early PPO checkpoint 68.6.
