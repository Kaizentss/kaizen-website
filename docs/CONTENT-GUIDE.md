# Writing for the Knowledge Center

Articles live in `src/content/knowledge/` as Markdown files. The file name is the
URL: `ford-pcm-clone.md` becomes `/knowledge/ford-pcm-clone.html`. The build adds
the article to the Knowledge Center index, the sitemap, `llms.txt`, and to the
"Technical case studies and guides" section of every service it lists.

## Rules

- **Real work only.** Never invent a case, a finding, a statistic or a customer.
- **Anonymize.** No customer or shop names, no full VINs (use the last 6 at most, or none), no plate numbers, no addresses, no credentials or security codes, no internal procedures you would not want competitors to copy.
- **Be specific.** Year range, make, model, engine, module name and part number family, symptom, codes, what was measured, what fixed it. Specific is what makes an article useful and citable.
- **Photos** of the actual vehicle, module, bench setup or scope capture are worth more than any stock image. Put them in `src/assets/img/kc/` and describe them in the alt text.
- **Write plainly.** Short sentences, no hype words ("cutting-edge", "unparalleled"), no claims you cannot back up.

## Front matter

```
---
title: 2018 Ford F-150 PCM: used unit cloned after water damage
seoTitle: Ford F-150 Used PCM Clone Case Study      (optional, ≤ 50 chars)
description: One or two sentences, 70–160 characters, saying what the reader learns.
type: case-study            (case-study | guide | requirements | reference | faq)
date: 2026-12-20
updated: 2027-01-05         (optional)
vehicle: 2018 Ford F-150 3.5L EcoBoost        (case studies)
module: PCM                                   (case studies)
symptom: No start, no communication with PCM  (case studies)
services:
  - module-cloning
  - board-level-programming
makes:
  - Ford
modules:
  - PCM
draft: true                 (optional: shown only in preview builds)
---
```

`services` must use service slugs from `src/data/services.mjs`.

## Case study structure

```
## The complaint
What the customer or shop reported, and what had already been tried.

## Findings
What was tested and measured, with the values that mattered.

## Resolution
What was done, and why that approach (program vs clone vs recover).

## Verification
How the repair was confirmed.

## Takeaways for technicians
One to three practical lessons.
```

Markdown supported: `##`/`###` headings, paragraphs, lists, **bold**, *italic*,
`code`, [links](/module-cloning.html), > quotes, tables, and fenced code blocks.
