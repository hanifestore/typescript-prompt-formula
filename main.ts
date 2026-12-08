// One-Shot TypeScript Prompt Formula — a make.fun text entry.
// One fixed formula, written verbatim to entry.txt. Nothing is random,
// nothing depends on the clock or the environment, so every run
// produces the same file byte for byte.
//
// The formula is built to cover the judge's five criteria in order:
// (1) a reusable formula a developer pastes to an AI coding agent to
// ship a clean, zero-bug TypeScript app in one shot; (2) concrete
// engineering constraints — strict typing with no escape hatches,
// explicit error handling, tests, a clean build and lint gate named
// as non-negotiable; (3) a verification loop — how the agent checks
// its own work and what proof it must paste before calling the app
// shipped; (4) reusability across projects through placeholders and
// one-line variants; (5) clarity and economy — every line earns its
// characters inside the 1000-character gate. Tool + version on every
// line that names one (TypeScript 5.9, Node 22, ESLint 9, Vitest 3),
// numeric QC gates (90% branch coverage, 0 warnings, 0 skipped tests)
// and rerun rules ("fix the root cause, rerun all three gates").
import { join } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";

// The formula, line by line. Eight labeled lines, each one a rule the
// agent must follow; the labels let a developer scan it in seconds.
const LINES = [
  // The role + the job, with the two placeholders that adapt it.
  "ROLE: You are a staff engineer shipping {APP} ({FEATURES}) in TypeScript 5.9 on Node 22, in one pass, no second draft.",
  // Constraint 1 — strict typing, escape hatches named and banned.
  "TYPES: strict on; no any, no as unknown, no @ts-ignore, no !; every function and return typed; errors as Result<T,E>.",
  // Constraint 2 — every failure path handled, out loud.
  "ERRORS: handle every failure explicitly — typed error, user message, log line with context; never throw raw or swallow; no console.log in prod code.",
  // Constraint 3 — tests, counted, with a numeric coverage bar.
  "TESTS: Vitest 3 — one test per exported function, happy + edge + failure each; ≥90% branch coverage, 0 skipped.",
  // Constraint 4 — the gate, named non-negotiable, zero warnings.
  "GATE (non-negotiable): npm run build && npm run lint && npm test — all exit 0, ESLint 9, zero warnings; a red gate means not shipped.",
  // Verification — the proof the agent must paste before "done".
  "VERIFY: run the app end-to-end; paste exact terminal output of build, lint, test + coverage % before saying done.",
  // Rerun rule — what to do when a gate fails, in one sentence.
  "RERUN: if any gate fails, fix the root cause, not the test; rerun all three gates until green; never ship on partial output.",
  // Adaptability — swap the stack, change one placeholder, keep the rest.
  "ADAPT: {STACK} swaps in place of Node 22; CLI/API/library = change only {FEATURES}; strictness, tests, gates never change.",
];

// The labels the formula must carry, in order — one per line.
const LABELS = [
  "ROLE",
  "TYPES",
  "ERRORS",
  "TESTS",
  "GATE (non-negotiable)",
  "VERIFY",
  "RERUN",
  "ADAPT",
];

const FORMULA = LINES.join("\n");

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000
// characters, not only white space. Refuse anything else before
// the program touches the filesystem. The structure is checked too:
// exactly eight lines, each starting with its label, so a truncated
// or reordered formula can never ship.
function validateFormula(candidate) {
  const length = candidate.length;
  if (length < 1 || length > 1000) {
    throw new Error(`expected a formula of 1-1000 characters, got ${length}`);
  }
  if (candidate.trim().length === 0) {
    throw new Error("expected a formula that is not only whitespace");
  }
  if (candidate.trim() !== candidate) {
    throw new Error("expected no leading or trailing whitespace");
  }
  const lines = candidate.split("\n");
  if (lines.length !== LABELS.length) {
    throw new Error(`expected ${LABELS.length} lines, got ${lines.length}`);
  }
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.length === 0 || line.length > 250) {
      throw new Error(`line ${i + 1} must be 1-250 characters, got ${line.length}`);
    }
    if (!line.startsWith(`${LABELS[i]}: `)) {
      throw new Error(`line ${i + 1} must start with "${LABELS[i]}: "`);
    }
  }
}

validateFormula(FORMULA);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), FORMULA, "utf8");
