---
title: Remote programming checklist: what your shop needs before the session
seoTitle: Remote Programming Checklist for Shops
description: The interface, laptop, power and network setup that make a remote OEM programming session succeed, and the common mistakes that cause failed flashes.
type: requirements
date: 2026-12-16
updated: 2026-12-28
cta: Request Remote Programming
services:
  - remote-oem-programming
  - module-coding-configuration
modules:
  - ECM
  - PCM
  - BCM
  - TCM
---

Remote programming moves the manufacturer software and the procedure to a specialist, but the physical setup at the vehicle is still the shop's job. Most failed remote sessions trace back to one of five things: power, connection, laptop configuration, the interface, or missing vehicle information. This checklist covers each.

## 1. Battery support

Programming can run for a few minutes or well over an hour, with the ignition on, modules awake and cooling fans possibly running. Voltage that sags or fluctuates during a flash is the single most common cause of a failed programming event.

- Use a **dedicated programming power supply** that can hold steady voltage under load. A battery charger in maintain or trickle mode is not a substitute.
- Connect it to the battery or the manufacturer's designated jump points before the session starts.
- Turn off loads you can control: headlamps, HVAC blower, heated seats, interior lights, and accessories plugged into the power outlets.

## 2. Interface

You need **one** of these:

- A Windows 10 or 11 laptop with an OEM interface, a J2534 device or an ENET OBD cable
- An Autel tablet with Remote Expert
- A TOPDON RLink Lite

Then:

- Have current firmware and drivers installed.
- Connect the interface to the laptop by USB where possible. Wireless links between the interface and laptop add a point of failure.
- Tell your remote provider the exact make and model of your interface in advance. Some manufacturers and modules require specific hardware, and it is better to find out before the vehicle is prepped.
- All equipment is verified case by case before the session.

## 3. Laptop

Skip this part if you use an Autel tablet or a TOPDON RLink Lite.

- Windows 10 or 11 with administrator access and current updates installed **before** the session. A forced update restart during a flash is a preventable failure.
- Sleep, hibernate, screen lock and USB power saving disabled.
- Plugged into AC power.
- Antivirus that does not block remote-desktop tools or the interface drivers.

## 4. Internet connection

- Use **wired internet** at the vehicle. A dropped connection can stop a flash.
- Test it at the vehicle, not at the front desk.
- Avoid guest networks that drop idle connections or block remote-access software.

## 5. Vehicle information and state

Have these ready before you book:

- Year, make, model and the **full 17-character VIN**
- The module being programmed, and its hardware and software part numbers from the label if visible
- Whether the replacement module is **new, used or remanufactured**
- Current trouble codes and a pre-scan if available
- Key fobs present, doors and hood in the state the procedure calls for

## Used modules need a different conversation

If the replacement module came from another vehicle, say so up front. Many manufacturers do not allow a used module to be reprogrammed to a new VIN. In those cases [module cloning](/module-cloning.html) is usually the right path, and knowing early avoids a wasted session.

## If something goes wrong mid-session

Do not disconnect anything or restart the laptop unless the specialist asks you to. Most interrupted flashes are recoverable if the module's bootloader is intact, and recovery is easier when the setup has not been changed. See [failed module recovery](/failed-module-recovery.html).
