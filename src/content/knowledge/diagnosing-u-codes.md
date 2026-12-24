---
title: Diagnosing U-codes: a practical approach to network communication faults
seoTitle: Diagnosing U-Codes and CAN Bus Faults
description: What lost-communication codes mean, why the module that sets the code is rarely the one at fault, and a step-by-step method for isolating CAN bus faults.
type: guide
date: 2026-12-16
updated: 2026-12-24
remoteOption: hands
cases:
  - mazda-cx-5-power-liftgate-not-working
  - range-rover-velar-airbag-light-b00a0-87
  - subaru-forester-u0126-u0122-u0131
  - gmc-sierra-grille-shutter-u0284-u0285
  - gmc-yukon-hands-free-liftgate-u1103
  - tesla-model-x-park-assist-unavailable
services:
  - can-bus-network-diagnostics
  - electrical-diagnostics
  - remote-diagnostics
modules:
  - Gateway
  - CAN bus
---

U-codes are network communication codes. They tell you that a module expected to hear from another module and did not, or heard something it could not use. They rarely tell you which part is broken.

## Read the pattern, not the code

The most useful first step is a full system scan that shows **which modules respond and which do not**, and which modules set lost-communication codes against which others.

- If **many modules** report losing **one module**, that module, its power, ground or its connection to the network are the first suspects.
- If **one module** reports losing **many**, suspect that module's own network connection.
- If **everything on one network** is silent, look for a fault that takes down the whole bus: a short to power or ground, a shorted module, or an open in the backbone.

## Know the network layout

Use the manufacturer's network topology diagram. You need to know:

- Which networks exist (often a high-speed CAN, one or more medium or low-speed buses, LIN sub-networks and, on newer vehicles, automotive Ethernet)
- Where the gateway sits
- Where the terminating resistors are
- Which modules share connectors or splice packs

## Measure

With the vehicle off and the network asleep, many high-speed CAN networks can be checked for termination resistance at the diagnostic connector. Two 120-ohm terminations in parallel read about **60 ohms**. Readings near 120 ohms suggest a missing termination or an open; readings near zero suggest a short between the lines. Always confirm the expected value for the specific vehicle.

With the network awake, a lab scope on CAN High and CAN Low shows far more than a meter: signal shape, noise, dropouts and a module that is holding the bus.

## Isolate

Where the network allows it, disconnect modules or splice packs one at a time while watching the bus. When the network recovers, you have found the section that contains the fault.

## Common causes

- Water intrusion in connectors and splice packs
- Collision damage to harnesses
- Aftermarket accessories tapped into network wiring
- Poor module power or ground, which makes a healthy module look dead
- A failed module pulling the bus down

## Related

- [CAN bus and network diagnostics](/can-bus-network-diagnostics.html)
- [Remote diagnostics](/remote.html)
