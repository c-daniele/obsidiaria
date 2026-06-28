---
description: Customization wizard - make this vault template yours (name, role, language, domain)
---

Run the **vault customization wizard**. This turns the shipped example profile (*Daniel Lacemore*, a *management consultant*) into the current user's own vault.

If the `vault-setup` skill is available in this session, load it and follow it — it carries the full variable reference. Otherwise, follow these steps directly:

## Procedure

1. **Read** `setup/profile.yml` to see the current values (the defaults on a fresh clone).
2. **Interview the user** with the `question` tool, pre-filling each question with the current value as the recommended option. Collect:
   - `principal_name` (full name) and `principal_short_name` (how to address them)
   - `principal_role` (their role/title)
   - `principal_org_type` (kind of organization — **no real company name**, keep it generic)
   - `primary_language` (working language for notes and deliverables)
   - `domain_summary` (one line: what they deliver)
   - `project_code_label` (their label for a project code, e.g. WBS / Job Code / Project ID)
   - `vault_abs_path` (absolute path to this vault on disk)
   - Values must not contain double quotes (they are written into `opencode.json`).
3. **Write** the answers into `setup/profile.yml` (preserve the comments; change only the values).
4. **Apply** the changes deterministically:
   ```bash
   node setup/apply-profile.mjs
   ```
   (run with `--dry-run` first to preview; `--defaults` resets to the shipped example).
5. **Tailor the domain section**: open `.opencode/.prompts/archie.md` and rewrite the `## Domains of expertise` block (marked with `<!-- CUSTOMIZE -->`) to match the user's real delivery domains. Keep the same concrete, grouped shape.
6. **Re-sync** the per-tool agent config:
   ```bash
   node 00_System/AI/sync-agents.mjs
   ```
7. **Report** what changed and remind the user to **restart the AI tool** so the new agents/commands load. Point them to `README.md` for the daily workflow.

Do not invent real client names or content. Setup edits only the configuration layer (plus Archie's domain block) — never the user's actual notes.
