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
---

A Flask web application built for an HCI user study, together with the analysis code.

## Tasks

* **Task 1.** Participants see two generated cat images, pick the one that looks more unnatural, and paint over the parts that look wrong.
* **Task 2.** Participants see a single image and brush the regions that look wrong, or move on if nothing does.

## Analysis

The painted regions are compared with Integrated Gradients attribution maps computed on the image generator, using overlap (IoU) and cosine similarity.
