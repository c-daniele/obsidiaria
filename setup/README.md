# Setup — make this vault yours

This template ships pre-filled with an **example profile**: **Daniel Lacemore**, a *management consultant* who works in *English* on *data platform and generative-AI delivery* — just one illustration; the system fits any knowledge worker. Customization rewrites that example into your own profile.

There are two ways to do it.

## Option A — the `/setup` wizard (recommended)

Open the vault with your AI coding agent (OpenCode, Claude Code or Kilo) and run:

```
/setup
```

The agent interviews you (name, role, language, domain, vocabulary, vault path), writes `profile.yml`, applies it, tailors the domain-specific section of the `archie` agent, and re-syncs the per-tool config. Then **restart the tool** so the new agents and commands load.

## Option B — by hand

1. Edit `setup/profile.yml` with your values:

   | Key | Meaning |
   |---|---|
   | `principal_name` | Your full name (also used in `owner:` fields) |
   | `principal_short_name` | How the agents address you (usually your first name) |
   | `principal_role` | Your role / title |
   | `principal_org_type` | Kind of organization (no real company name) |
   | `primary_language` | Working language for notes and deliverables |
   | `domain_summary` | One line: what you deliver |
   | `project_code_label` | Your label for a project identifier code |
   | `vault_abs_path` | Absolute path to this vault on disk |

2. Preview, then apply:

   ```bash
   node setup/apply-profile.mjs --dry-run   # preview
   node setup/apply-profile.mjs             # apply
   ```

3. Open `.opencode/.prompts/archie.md` and rewrite the `## Domains of expertise` block to match what you actually deliver. (Find-and-replace can't do this part well — it needs your judgement.)

4. Re-sync the per-tool agent config and restart your tool:

   ```bash
   node 00_System/AI/sync-agents.mjs
   ```

## How `apply-profile.mjs` works

It replaces the **previous** values with the **current** ones from `profile.yml`, across `AGENTS.md`, `00_System/System Guide.md`, the agent prompts, the slash commands, the templates and `opencode.json`. On the first run the "previous" values come from `profile.defaults.yml`; afterwards from `setup/.profile.prev.yml` (a snapshot written after each apply). The script never touches your actual notes — only the configuration layer.

- Reset to the shipped example at any time: `node setup/apply-profile.mjs --defaults`
- Values must not contain double quotes (they are written into `opencode.json`).
- `setup/.profile.prev.yml` is local state and is git-ignored.
