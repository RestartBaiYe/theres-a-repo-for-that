---
title: Show only tools for my device
labels: medium, area: site
---

Someone on a phone does not want Windows programs.

## What to do

Add a way to choose a system, such as Windows or Android. Keep the choice in the address, so a link to a search shows the same results.

## Where

- `src/pages/Home.tsx` and `src/search.ts`

## Done when

- [ ] Choosing "Windows" also keeps tools that run in the browser.
- [ ] The choice survives a reload, and "There's no repo for that" is right after filtering.
- [ ] Tests for the filter.
