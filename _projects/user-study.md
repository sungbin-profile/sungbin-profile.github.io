---
title: "Perceived artifacts in generated images: a user study"
order: 4
period: "2025 · P4C Lab"
summary: "A web application for collecting where people see something wrong in generated images, with scripts that compare those regions against model attributions."
tags:
  - "HCI"
  - "User Study"
  - "Explainable AI"
code: "https://github.com/tjdqls0508/HCI_User_Study_Web"
# 아래는 한국어 모드에서 보이는 문구입니다. 지우면 영어가 그대로 나옵니다.
title_ko: "생성 이미지에서 사람이 느끼는 어색함: 사용자 실험"
period_ko: "2025 · P4C 연구실"
summary_ko: "생성 이미지에서 사람들이 어디가 이상하다고 보는지 수집하는 웹 애플리케이션과, 그 영역을 모델 기여도와 비교하는 스크립트."
body_ko: |
  HCI 사용자 실험을 위해 만든 Flask 웹 애플리케이션과 분석 코드입니다.

  ## 과제

  * **과제 1.** 참가자는 생성된 고양이 이미지 두 장을 보고 더 부자연스러운 쪽을 고른 뒤, 이상해 보이는 부분을 칠합니다.
  * **과제 2.** 참가자는 이미지 한 장을 보고 이상해 보이는 영역을 칠하거나, 이상한 곳이 없으면 넘어갑니다.

  ## 분석

  칠한 영역을 이미지 생성 모델에서 계산한 Integrated Gradients 기여도 지도와 비교합니다. 겹침 정도(IoU)와 코사인 유사도를 씁니다.
---

A Flask web application built for an HCI user study, together with the analysis code.

## Tasks

* **Task 1.** Participants see two generated cat images, pick the one that looks more unnatural, and paint over the parts that look wrong.
* **Task 2.** Participants see a single image and brush the regions that look wrong, or move on if nothing does.

## Analysis

The painted regions are compared with Integrated Gradients attribution maps computed on the image generator, using overlap (IoU) and cosine similarity.
