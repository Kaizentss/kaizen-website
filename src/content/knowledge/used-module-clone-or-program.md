---
title: Used control module: should you clone it or program it?
seoTitle: Used ECU, BCM or TCM: Clone or Program?
description: How to decide between cloning and programming when replacing an ECM, PCM, BCM or TCM, and why the condition of the replacement module matters most.
type: guide
date: 2026-12-16
updated: 2026-12-28
remoteOption: mailin
cta: Ask About a Used Module
cases:
  - hummer-h3-used-abs-module-vin-mismatch
  - saab-9-3-used-ecm-programming
  - jaguar-x-type-used-ecm-not-compatible
  - bmw-650i-used-transmission-tcm-cloning
services:
  - module-cloning
  - module-coding-configuration
modules:
  - ECM
  - PCM
  - BCM
  - TCM
---

When a control module fails, the replacement usually comes from one of four places: a new part from the manufacturer, a remanufactured unit, a used part from a salvage vehicle, or the original module after repair. Which one you have largely decides whether the module should be **programmed** or **cloned**.

## The short answer

| Replacement module | Usual approach | Why |
|---|---|---|
| New from the manufacturer | Program | It is designed to receive software, VIN and setup from OEM software. |
| Remanufactured | Program, sometimes clone | Depends on how it was prepared. Many arrive "virgin"; some keep old data. |
| Used from another vehicle | Clone | It still carries the donor vehicle's identity, which many OEMs will not overwrite. |
| Original, repaired | Neither, or recover | If the data survived, it may need nothing. If not, it may need recovery. |

## What programming does

Programming loads the manufacturer's software and calibration onto the module, writes the VIN, and is usually followed by setup procedures such as an immobilizer relearn, configuration or adaptation reset. It is the manufacturer's intended path for a new module.

The limitation is that the manufacturer decides what is allowed. Some modules can be programmed only once. Some cannot accept a new VIN once one has been written. Some require security access that is only available through specific credentials.

## What cloning does

Cloning reads the stored data from the vehicle's original module and writes it into the replacement. Done correctly, the vehicle sees the replacement as the original: same VIN, same immobilizer data, same configuration and often the same learned values.

Cloning needs two things:

1. **The original module must be readable.** A module that will not communicate on the vehicle can often still be read on the bench or directly at board level.
2. **The replacement must be compatible.** Typically that means matching hardware and part number. A "close enough" donor is a common reason cloning fails.

## Check compatibility before buying a donor

The cheapest time to avoid a problem is before the used module is bought. Compare the hardware part number on the original module's label with the donor, and send both to your programmer if you are unsure. Software part numbers can differ; hardware generally should not.

## Can a used BCM be programmed?

It depends on the make. Some body modules accept a new VIN and are set up like a new part. Others stay tied to their first vehicle, and the original data has to be cloned. Send both part numbers before you buy the used one.

## When neither works

Some modules use secured processors whose data cannot be transferred, and some manufacturers lock programming in ways that leave a new part as the only option. A good programmer will tell you this before you ship anything, not after.

## Related

- [Automotive module cloning](/module-cloning.html)
- [Mail-in module services](/mail-in.html)
- [Board-level module programming](/board-level-programming.html)
