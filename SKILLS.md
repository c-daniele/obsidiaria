# Skills

This vault uses two kinds of agent skills: a couple **bundled** with the template, and a few **optional external** ones that the agents will use if present and gracefully skip if not.

## Bundled (shipped in this repo)

| Skill | Location | Used by | Purpose |
|---|---|---|---|
| `vault-setup` | `.opencode/skills/vault-setup/` | `/setup` | The customization wizard (see `setup/README.md`). |
| `playground` | `.opencode/skills/playground/` | `/playground` | Generate self-contained interactive HTML playgrounds. |

## Optional external skills

The specialized agents reference these third-party skills. They are **not vendored** here (each has its own author and license); the agents apply their principles even when the skill is absent, so nothing breaks if you don't install them. Install them with your agent's skill manager if you want the full experience.

| Skill | Source | Used by | What it adds |
|---|---|---|---|
| `write-well` | [`4thel00z/write-well`](https://github.com/4thel00z/write-well) | Archie | Prose editing pass: cut filler, kill throat-clearing, control voice. |
| `doc-coauthoring` | [`anthropics/skills`](https://github.com/anthropics/skills) | Archie | Structured workflow for co-authoring proposals and specs. |
| `html-ppt` | [`lewislulu/html-ppt-skill`](https://github.com/lewislulu/html-ppt-skill) | Friday | Author professional static HTML slide decks. |
| `univer-cli` | [`dream-num/skills`](https://github.com/dream-num/skills) | (optional) | Terminal-native spreadsheet engine for `.xlsx` deliverables. |

`skills-lock.json` records the public sources above so a skills manager can fetch them. All credit goes to the respective authors.

> Tip: the agents also expect Obsidian-specific skills `obsidian-markdown` and `obsidian-bases`, plus `find-skills` to discover more. These are commonly available in the agent ecosystem; install whichever your tool supports.
