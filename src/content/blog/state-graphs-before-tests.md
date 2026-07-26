---
title: 'Draw the state graph before writing tests'
description: 'A feature is a graph of states and transitions. Test plans written without the graph miss the edges.'
date: 2026-06-14
---

Most test plans are written as lists: "check login", "check wrong password",
"check logout". Lists hide structure. A feature is not a list — it's a graph
of states and the transitions between them, and every bug I care about lives
on a transition, not in a state.

## The method

1. Mine the screens and states from code, not from memory. The code knows
   about the error states the PM forgot.
2. Draw every transition as an edge: what triggers it, what guards it.
3. Only then overlay coverage: for each edge, is there an automated test that
   drives it?

The uncovered edges *are* the test plan. Usually they cluster in the same
places: interrupted flows, back-navigation, expired sessions, retries.

## Why lists fail

A list of test cases is a set of nodes. But users don't teleport between
nodes — they traverse edges, in orders you didn't write down. When a
selfie-check flow has 9 states and 21 transitions, a 12-item checklist is
not "pretty good coverage", it's 12/21 edges at best, and nobody can tell
which 9 are missing.

Draw the graph. The gaps become visible, arguable, and countable.
