#!/usr/bin/env node
// ---------------------------------------------------------------------------
// apply-profile.mjs — Customize the vault from setup/profile.yml.
//
// It replaces the PREVIOUS profile values with the current ones across the
// whole vault config (AGENTS.md, System Guide, agent prompts, commands,
// templates, opencode.json, README). The "previous" values come from
// setup/.profile.prev.yml (last run) or, on the first run, from
// setup/profile.defaults.yml.
//
// USAGE:
//   node setup/apply-profile.mjs            # apply profile.yml
//   node setup/apply-profile.mjs --dry-run  # show what would change, write nothing
//   node setup/apply-profile.mjs --defaults # reset profile.yml to factory defaults and apply
//
// After running, regenerate the per-tool agent config:
//   node 00_System/AI/sync-agents.mjs
// ---------------------------------------------------------------------------

import {
  readFileSync, writeFileSync, readdirSync, statSync, existsSync, copyFileSync,
} from "node:fs";
import { dirname, join, relative, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";

const SETUP_DIR = dirname(fileURLToPath(import.meta.url));
const ROOT = join(SETUP_DIR, "..");

const args = new Set(process.argv.slice(2));
const DRY = args.has("--dry-run");
const USE_DEFAULTS = args.has("--defaults");

const PROFILE = join(SETUP_DIR, "profile.yml");
const DEFAULTS = join(SETUP_DIR, "profile.defaults.yml");
const PREV = join(SETUP_DIR, ".profile.prev.yml");

// --- tiny flat-YAML reader (key: "value", tolerates inline # comments) ------
function parseProfile(text) {
  const out = {};
  for (const raw of text.split(/\r?\n/)) {
    const m = raw.match(/^\s*([A-Za-z0-9_]+)\s*:\s*(.*)$/);
    if (!m) continue;
    const rest = m[2];
    let v;
    const q = rest[0];
    if (q === '"' || q === "'") {
      const end = rest.indexOf(q, 1);
      if (end === -1) continue;
      v = rest.slice(1, end); // content between quotes, ignore any trailing comment
    } else {
      const hash = rest.indexOf(" #");
      v = (hash === -1 ? rest : rest.slice(0, hash)).trim();
    }
    if (!v) continue;
    out[m[1]] = v;
  }
  return out;
}

// --- variables and how to match them ----------------------------------------
// Order matters: full name BEFORE short name so "Daniel Lacemore" -> "Jane Smith"
// happens before the bare "Daniel" -> "Jane" word replacement.
const VARS = [
  { key: "principal_name", mode: "plain" },
  { key: "principal_short_name", mode: "word" },
  { key: "principal_role", mode: "plain" },
  { key: "principal_org_type", mode: "plain" },
  { key: "domain_summary", mode: "plain" },
  // language: word-boundary, and never touch the translator agent (it is
  // intentionally about translating between two languages).
  { key: "primary_language", mode: "word", skip: [".opencode/.prompts/translator.md"] },
  { key: "project_code_label", mode: "word" },
  { key: "vault_abs_path", mode: "plain" },
];

const SKIP_DIRS = new Set([".git", "node_modules", "setup"]);
const SKIP_FILES = new Set(["package-lock.json", "bun.lock"]);
const EXTS = new Set([".md", ".base", ".json", ".mjs", ".js", ".yml", ".yaml", ".txt"]);

function listFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (SKIP_DIRS.has(entry)) continue;
      out.push(...listFiles(full));
    } else if (EXTS.has(extname(entry)) && !SKIP_FILES.has(entry)) {
      out.push(full);
    }
  }
  return out;
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function replaceInText(text, oldVal, newVal, mode) {
  if (mode === "word") {
    const re = new RegExp(`\\b${escapeRe(oldVal)}\\b`, "g");
    let count = 0;
    const next = text.replace(re, () => { count++; return newVal; });
    return { next, count };
  }
  // plain
  const parts = text.split(oldVal);
  return { next: parts.join(newVal), count: parts.length - 1 };
}

// --- main -------------------------------------------------------------------
if (USE_DEFAULTS) {
  copyFileSync(DEFAULTS, PROFILE);
  console.log("• profile.yml reset to factory defaults");
}

const newProfile = parseProfile(readFileSync(PROFILE, "utf8"));
const oldSource = existsSync(PREV) ? PREV : DEFAULTS;
const oldProfile = parseProfile(readFileSync(oldSource, "utf8"));

const plan = VARS
  .map((v) => ({ ...v, old: oldProfile[v.key], val: newProfile[v.key] }))
  .filter((v) => v.val && v.old && v.val !== v.old);

if (plan.length === 0) {
  console.log("Nothing to change: profile values match the previous state.");
  console.log(`(old values read from: ${relative(ROOT, oldSource)})`);
  process.exit(0);
}

console.log(`Applying profile  (old: ${relative(ROOT, oldSource)} -> new: setup/profile.yml)${DRY ? "  [DRY RUN]" : ""}`);
for (const v of plan) console.log(`  • ${v.key}: "${v.old}" -> "${v.val}"`);
console.log("");

const files = listFiles(ROOT);
let totalReplacements = 0;
let touchedFiles = 0;

for (const file of files) {
  const relForward = relative(ROOT, file).split(sep).join("/");
  let text = readFileSync(file, "utf8");
  let fileCount = 0;
  for (const v of plan) {
    if (v.skip && v.skip.some((s) => relForward === s || relForward.endsWith("/" + s))) continue;
    const { next, count } = replaceInText(text, v.old, v.val, v.mode);
    if (count > 0) { text = next; fileCount += count; }
  }
  if (fileCount > 0) {
    touchedFiles++;
    totalReplacements += fileCount;
    console.log(`  ${relForward}  (${fileCount})`);
    if (!DRY) writeFileSync(file, text);
  }
}

console.log("");
console.log(`${DRY ? "Would replace" : "Replaced"} ${totalReplacements} occurrence(s) across ${touchedFiles} file(s).`);

if (!DRY) {
  copyFileSync(PROFILE, PREV);
  console.log(`Snapshot saved to ${relative(ROOT, PREV)}.`);
  console.log("");
  console.log("Next step — regenerate the per-tool agent config:");
  console.log("  node 00_System/AI/sync-agents.mjs");
}
