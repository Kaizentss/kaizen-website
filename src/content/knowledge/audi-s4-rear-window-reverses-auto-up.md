---
title: "2023 Audi S4: rear window reverses and stops halfway"
seoTitle: "Audi S4 Window Reverses on Auto-Up: Cause and Fix"
description: The driver-side rear window on a 2023 Audi S4 reversed on auto-up and stopped halfway. Recoding the door module with factory software fixed it.
type: case-study
draft: true
date: 2026-12-24
vehicle: 2023 Audi S4
module: Rear door control module
symptom: Window reverses and stops halfway
makes:
  - audi
services:
  - module-coding-configuration
  - local-oem-programming
photos:
  - audi-s4-window-initialized | Audi ODIS screen: driver side rear door control module successfully initiated
  - audi-s4-parameters-written | Audi ODIS screen: rear driver side door module parameters written successfully
---

## Customer concern

On auto-up, the driver-side **rear window started to close, then reversed and stopped about halfway**. The shop had tried to relearn the window several times with a scan tool, and it failed every time.

## What we found

We confirmed the fault and saw the same relearn failure. The rear door control module needed its coding refreshed before it would accept the window setup.

## What we did

We recoded the rear door control module with Audi factory software, then completed the window setup and cleared the codes.

## Result

The window works normally in both auto-up and auto-down.
