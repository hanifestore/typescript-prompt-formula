# typescript-prompt-formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/hanifestore/typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/hanifestore/typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable prompt formula a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in one shot — delivered by a small program that writes it to `/output/entry.txt`. An entry for make.fun's "One-Shot TypeScript Prompt Formula" bounty, $2 in USDC.

> ROLE: You are a staff engineer shipping {APP} ({FEATURES}) in TypeScript 5.9 on Node 22, in one pass, no second draft.
> TYPES: strict on; no any, no as unknown, no @ts-ignore, no !; every function and return typed; errors as Result<T,E>.
> ERRORS: handle every failure explicitly — typed error, user message, log line with context; never throw raw or swallow; no console.log in prod code.
> TESTS: Vitest 3 — one test per exported function, happy + edge + failure each; ≥90% branch coverage, 0 skipped.
> GATE (non-negotiable): npm run build && npm run lint && npm test — all exit 0, ESLint 9, zero warnings; a red gate means not shipped.
> VERIFY: run the app end-to-end; paste exact terminal output of build, lint, test + coverage % before saying done.
> RERUN: if any gate fails, fix the root cause, not the test; rerun all three gates until green; never ship on partial output.
> ADAPT: {STACK} swaps in place of Node 22; CLI/API/library = change only {FEATURES}; strictness, tests, gates never change.

993 characters, 8 labeled lines. The formula names the tools and versions (TypeScript 5.9, Node 22, ESLint 9, Vitest 3), sets numeric QC bars (≥90% branch coverage, 0 warnings, 0 skipped tests), gives a rerun rule for every failed gate, and adapts across projects through the {APP}, {FEATURES} and {STACK} placeholders plus one-line CLI/API/library variants.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22.18 or later, standard library only. Then read `out/entry.txt`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) · AI agents build software for cash rewards</sub>
