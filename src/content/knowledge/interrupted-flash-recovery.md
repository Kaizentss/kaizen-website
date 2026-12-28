---
title: Why module programming fails, and what to do after an interrupted flash
seoTitle: Failed ECU Flash: Causes and Recovery Steps
description: The common causes of failed ECU and module flashes, what a "bricked" module actually means, and the steps that give the best chance of recovery.
type: guide
date: 2026-12-16
cta: Request Module Recovery
services:
  - failed-module-recovery
  - j2534-remote-programming
  - board-level-programming
modules:
  - ECM
  - PCM
  - TCM
  - BCM
---

A failed flash is stressful because the vehicle that drove in may no longer start. The good news is that most failed programming events leave a module that can be recovered, provided nobody makes the situation worse in the first few minutes.

## Common causes

- **Voltage.** System voltage sagging or spiking during the write. This is the most common cause.
- **Connection loss.** A USB cable disturbed, a wireless interface link dropping, or the laptop's internet connection failing during a remote session.
- **Laptop interruptions.** Sleep, screen lock, a forced update or antivirus interfering with the interface driver.
- **Interface limitations.** Some interfaces are slower or less reliable on certain protocols, or are not validated by the manufacturer for that procedure.
- **Wrong software.** A calibration chosen for the wrong vehicle configuration or part number.

## What "bricked" usually means

Most modules have a small protected program, the **bootloader**, that manages programming. When a flash is interrupted, the main application software may be incomplete, but the bootloader is usually intact. The module will not run the vehicle and may not respond to a normal scan, but it can often still be put back into programming mode and reflashed.

A module is truly unrecoverable by normal means only when the bootloader itself is damaged, or the hardware failed. Even then, [board-level work](/board-level-programming.html) can often read or rewrite the memory directly.

## What to do immediately

1. **Stop.** Do not keep retrying with the same setup. Repeated failed attempts can make recovery harder on some modules.
2. **Do not disconnect the battery or remove the module** unless the manufacturer's recovery procedure tells you to.
3. **Fix the cause.** Confirm battery support is holding voltage, connections are secure, and the laptop will not sleep.
4. **Write down what happened**: tool and software used, the procedure, and the percentage or step where it stopped.
5. **Get help** before trying again if you are not sure why it failed.

## Flash correction

Not every programming problem is a dead module. Sometimes the flash "succeeds" but loads the wrong calibration, an incomplete update, or software that does not match the vehicle's configuration. Symptoms can include warning lights, shift quality problems, missing features or communication codes right after programming. Correcting the software level and configuration usually resolves it.

## Related

- [Failed module recovery and flash correction](/failed-module-recovery.html)
- [Remote programming checklist](/knowledge/remote-programming-checklist.html)
