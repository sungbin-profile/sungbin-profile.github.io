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
# 아래는 한국어 모드에서 보이는 문구입니다. 지우면 영어가 그대로 나옵니다.
title_ko: "Bullet Bills: 분포형 크리틱을 쓴 이산 MPO"
period_ko: "2026 · 강원대 고급 강화학습 경진대회 2라운드"
summary_ko: "연속 제어 생존 과제를, 행동 공간을 이산화하고 절단 분위수 크리틱으로 MPO를 학습시켜 풀었습니다."
body_ko: |
  양쪽에서 총알이 날아오는 발판 스테이지에서 180초 동안 살아남아야 합니다.

  ## 접근

  * **행동.** 연속 행동(이동, 점프)을 35개의 이산 행동으로 근사합니다. 이동 7단계 × 점프 5단계입니다.
  * **알고리즘.** 이산 행동 MPO입니다. E-step은 35개 행동 전체에 대해 비모수적으로 정확히 계산하고, M-step에는 KL 신뢰 영역을 둡니다. 크리틱은 TQC로, 분위수 25개짜리 네트워크 두 개를 쓰고 상위 분위수를 잘라 과대평가를 줄이며, 5-step return을 사용합니다.
  * **입력 특징.** 원래 상태와 함께, 행동별 1초 뒤 생존 예측과 미래 시점·위치별 위험 격자를 신경망에 넣습니다. 둘 다 현재 관측에서 환경과 같은 물리 규칙으로 계산합니다. 행동 선택은 여전히 모두 신경망이 합니다.
  * **학습 효율.** 좌우 반전을 데이터 증강으로 쓰고, 오래 살아남은 에피소드를 재생해 어려운 후반부에서 학습을 시작하는 방법(late start)을 씁니다.

  ## 결과

  제출한 모델은 약 1,200만 스텝 시점의 스냅샷으로, 60회 평가에서 평균 147초를 살아남았습니다. 이후 스냅샷은 점수가 더 낮아서(2,100만 스텝 132초, 2,900만 스텝 129초) 앞선 것을 제출했습니다.
---

The agent has to survive 180 seconds on a platform stage while bullets enter from both sides.

## Approach

* **Actions.** The continuous action (move, jump) is approximated by 35 discrete actions: 7 movement levels by 5 jump levels.
* **Algorithm.** Discrete-action MPO, with an exact non-parametric E-step over all 35 actions and a KL trust region in the M-step. The critic is TQC: two networks of 25 quantiles each, with the top quantiles truncated to limit overestimation, and 5-step returns.
* **Input features.** Alongside the raw state, the network receives a one-second survival prediction for every action and a danger grid over future steps and positions. Both are computed from the current observation with the same physics rules the environment uses. The network still chooses every action.
* **Training efficiency.** Left-right mirroring as data augmentation, and late starts that replay a long-surviving episode so training can begin from the harder second half.

## Result

The submitted model is a snapshot from about 12 million steps, which averaged 147 seconds of survival over 60 episodes. Later snapshots scored lower (132 seconds at 21 million steps, 129 at 29 million), so the earlier one was submitted.
