---
id: 0001-record-architecture-decisions
title: "ADR 0001: Record Architecture Decisions"
sidebar_position: 1
---

# 1. Record architecture decisions

Date: 2026-01-01

## Status

Accepted

## Context

We need to record the architectural decisions made on this project, using the
[MADR](https://adr.github.io/madr/) (Markdown Architecture Decision Records)
format so decisions and their rationale are versioned alongside the code they
affect.

## Decision

We will use MADR-style Architecture Decision Records, stored under
`apps/docs/docs/adr/`, one file per decision, numbered sequentially.

## Consequences

- Every significant architectural or technology choice (e.g. layering rules,
  bundler choice, quality gates) should be captured as a new ADR here.
- ADRs are immutable once accepted; superseding decisions get a new ADR that
  references the one it replaces.

---

_This is the extension point for future ADRs — add
`000N-short-title.md` files as decisions are made, and list them in
`sidebars.ts`._
