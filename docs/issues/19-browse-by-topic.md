---
title: Add a page to browse tools by topic
labels: medium, area: site
---

People who do not know what to type have nothing to look through.

## What to do

Add a page that groups the write-ups, such as Photos, Files or Studying. Add a `group` field to the files in `tools/`.

## Where

- `src/tools.ts`, a new page in `src/pages/`, `src/App.tsx`, `src/prerender.tsx`, `test/tools.test.ts`

## Done when

- [ ] Every write-up has a group, and the test explains a wrong one.
- [ ] The page is linked in the menu and works on a phone.
