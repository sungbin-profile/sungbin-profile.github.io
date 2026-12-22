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
# 아래는 한국어 모드에서 보이는 문구입니다. 지우면 영어가 그대로 나옵니다.
title_ko: "QWOPASKL: 허들 경주 달리기 학습"
period_ko: "2026 · 강원대 고급 강화학습 경진대회 3라운드"
summary_ko: "관절 키 8개를 조작해 바람 속에서 허들 5개가 있는 100m를 달리는 PPO 에이전트. 완주율 94%."
body_ko: |
  물리 기반 달리기 선수를 키 8개로 조작해, 허들 5개와 바람이 있는 100m를 120초 안에 완주해야 합니다.

  ## 접근

  * **행동 공간 절반으로 줄이기.** 키 8개는 각 키 쌍의 차이만큼만 관절을 움직이므로, 정책은 값 4개를 출력하고 이를 키 8개의 세기로 펼칩니다.
  * **허들 기억하기.** 허들은 화면 좌표에서 잠깐만 보입니다. 작은 메모리가 이를 '내 몸 앞 몇 미터'로 바꿔 정책이 계속 쓸 수 있게 합니다.
  * **모방하다가 모방 끊기.** 영상에서 한 걸음 분량의 참조 동작을 손으로 라벨링해 푸리에 계수로 저장했습니다. 학습 초반에는 이를 따라 하면 보상을 받고, 가중치를 점점 줄여 마지막 단계에서는 0이 됩니다.
  * **비대칭 actor-critic.** 가치 함수는 실제 허들 위치와 발 위치를 추가로 봅니다. 정책은 공식 관측만 봅니다.
  * **단계별 커리큘럼.** 달리기, 허들 넘기, 덜 넘어지기, 속도 순으로 약 25번 이어서 학습했고, 합계 약 4억 7천만 스텝입니다.

  ## 결과

  평가 600회에서 주 모델은 94.2%를 완주했고 평균 기록은 57.93초입니다.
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
