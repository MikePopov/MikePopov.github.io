---
title: 'Give your QA agent a memory'
description: 'An AI agent that re-diagnoses the same flaky test every week is not an assistant. Knowledge graphs fix the amnesia.'
date: 2026-05-02
---

An AI coding agent with no memory re-discovers your codebase every session.
For QA work this is fatal: the value of a QA engineer is precisely the
accumulated context — which tests flake, which endpoints lie, which envs
drift.

## What to remember

Not code. Code lives in the repo and the agent can read it. Remember the
things the repo *doesn't* say:

- flake root causes, with dates ("retry storm after the 2025-11 gateway bump")
- endpoint quirks per environment
- ownership: which team answers for which service
- runbook steps that took an afternoon to figure out

## What deliberately to forget

Ephemeral state (current branch, today's task), secrets, and anything the
repo already records. A memory full of noise is worse than no memory — the
agent starts trusting stale facts over fresh code.

## Temporal invalidation is the hard part

Facts about systems expire. A knowledge graph that tracks `valid_at` /
`invalid_at` per fact lets new truth supersede old truth without deleting
history — so the agent can answer both "what's the rate limit" and "when did
it change". That second question is where half of all debugging starts.
