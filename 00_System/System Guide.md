---
type: system
created: 2026-04-03
last_modified_by: AI
tags:
  - system
---

# System Guide — Operational Vault

> Reference document for the vault's structure, properties and conventions.
> Both Daniel and the AI agents must follow these rules.

---

## 1. Folder Structure

| Folder | Purpose |
|--------|---------|
| `00_System` | Operating model, dashboard, templates, bases, views, AI configuration |
| `01_Inbox` | The single raw-capture folder. Everything enters here before being routed |
| `02_Daily` | One daily note per day (format: `YYYY-MM-DD`) |
| `03_Projects` | One note per project, identified by a WBS code |
| `04_Activities` | One note per **activity** (multi-day or recurring deliverable). Tasks live as `#task` checkboxes inside the activity |
| `05_Meetings` | Concise, extraction-friendly meeting notes |
| `06_Notes` | Support notes (`type: note`) and deliverables (`type: deliverable`), linked to an activity or project |
| `07_Accounts` | Client details: projects, credentials, org chart |
| `08_Attachments` | Attached files (images, PDFs, etc.) |
| `09_People` | People profiles: name, role, company, AI memories |
| `90_Archive` | Inactive material |

---

## 2. Note Types & Properties

### Common Properties
Every note MUST have at least:
- `type`: identifies the note type
- `created`: creation date (YYYY-MM-DD)
- `tags`: array of tags

### Daily Note (`type: daily`)
| Property | Type | Values | Notes |
|----------|------|--------|-------|
| date | date | YYYY-MM-DD | Date of the day |
| day_status | text | planning / active / closed | State of the day |

### Project (`type: project`)
| Property | Type | Values | Notes |
|----------|------|--------|-------|
| wbs | text | WBS code | Unique identifier |
| status | text | active / on-hold / completed / cancelled | |
| health | text | green / amber / red | Project health signal |
| priority | text | p1 / p2 / p3 | |
| client | text | Link to the account | |
| owner | text | | Responsible person |
| last_update | date | | Updated when status changes materially |
| next_milestone | date | | |
| economic_estimate | number | | Initial estimate |
| wbs_total | number | | Total WBS value |
| consumed | number | | Amount consumed |
| etc_amount | number | | Estimate to Complete |
| balance | number | | Available balance |

### Activity (`type: activity`)
An activity is a unit of work that lasts days/weeks and gathers several tasks. It is **always associated with a client** (`client`; use `[[Internal]]` if there is no external client) and optionally with a project. It can have precise dates or be **recurring** (tag `recurring`).

The Activity is the **Master note**: the hub from which you reach everything about that unit of work. An Activity can have linked (hierarchical relationship, via the `activity` property on the child notes):
- 1+ **Deliverables** (`type: deliverable` in `06_Notes/`, or non-md files in `08_Attachments/`)
- 1+ **Meeting minutes** (`type: meeting` in `05_Meetings/`)
- 1+ **Support notes** (`type: note` in `06_Notes/`)

The Master holds **state + pointers, never the detail**: description, open points, tasks, decisions in summary (Log) and the index of materials. The detailed content lives in the child notes. See §2-bis for the routing rules.

| Property | Type | Values | Notes |
|----------|------|--------|-------|
| status | text | planned / ongoing / on-hold / completed / cancelled | |
| priority | text | p1 / p2 / p3 | |
| client | link | `[[Account]]` | Client — always populated (even `[[Internal]]`) |
| project | link | `[[Project]]` | Optional |
| owner | text | | Activity owner |
| start_date | date | | Start date |
| due_date | date | | Expected completion date |
| completed_date | date | | Populated when `status: completed` |
| waiting_for | text | | Reason/person if `on-hold` |
| recurrence | text | e.g. `monthly:1`, `weekly:mon` | Only if recurring |
| meeting | link | `[[YYYY-MM-DD ...]]` | If it originated from a meeting minute |

**Canonical sections** of the Activity note (Activity Note template):
- `## Description` — objective in 2-3 sentences
- `## Context` — table with the key fields
- `## Open Points` — **the single home for the open points** of the activity and its deliverables. Table:
  ```
  | ID | Point | Blocking for | Status | Expected from / by |
  |----|-------|--------------|--------|--------------------|
  | OP1 | ... | [[Deliverable]] / activity | 🔴 open / 🟡 in-progress / ✅ closed | Person, date |
  ```
  Sequential IDs (`OP1`, `OP2`, ...). When an OP closes: status `✅ closed`, a resolution row in the Log and an update to the impacted deliverable. If an OP requires an action from Daniel, also generate the corresponding `#task` in `## Tasks`.
- `## Tasks` — `#task` checkboxes (see below)
- `## Materials` — auto-generated index (Dataview) of child notes + manual list of non-markdown attachments
- `## Notes` — only schematic summaries and stable context (short bullets); the detail goes in the child notes
- `## Log` — append-only, one row per relevant update

The **tasks** of the activity are markdown checkboxes in the `## Tasks` section, in Tasks-plugin format (`tasksPluginEmoji`):
```
- [ ] description #task [owner::Name] 📅 YYYY-MM-DD <⏫/🔼/🔽> [🆔 id] [⛔ dependency-id] [🔁 every ...]
```
- `#task` mandatory · `[owner::Name]` Dataview inline field · `📅` due date · `⏫/🔼/🔽` priority · `🆔` id · `⛔` dependency (blocked-by) · `🔁` recurrence.

### Meeting (`type: meeting`)
| Property | Type | Values | Notes |
|----------|------|--------|-------|
| date | date | | Meeting date |
| meeting_type | text | internal / client / workshop / 1-1 | |
| participants | multitext | | List of participants |
| activity | link | `[[Activity]]` | Linked Activity Master, if relevant |
| project | text | | Linked project |
| follow_up_status | text | pending / processed / na | Post-meeting processing state |

### Account (`type: account`)
| Property | Type | Values | Notes |
|----------|------|--------|-------|
| status | text | active / inactive | |
| industry | text | | Sector |
| main_contact | text | | Primary contact |

### People (`type: people`)
| Property | Type | Values | Notes |
|----------|------|--------|-------|
| company | text | | Company |
| role_title | text | | Role/Title |
| email | text | | |
| phone | text | | |

### Free Note (`type: note`)
A **support/working** note: notes, brainstorming, intermediate analysis, inputs gathered on calls, reference material (how-tos, snippets). It is NOT intended for the client: if the content is a client-facing output, use `type: deliverable`.
| Property | Type | Values | Notes |
|----------|------|--------|-------|
| activity | link | `[[Activity]]` | Linked Activity Master — always populate it if the note belongs to an activity |
| project | text | | Linked project (optional) |
| source | text | | Origin of the note |

### Deliverable (`type: deliverable`)
Output intended for the client (or external stakeholders): technical proposal, solution design, economic estimate, deliverable analysis, executive summary. It lives in `06_Notes/`. It is the **authoritative source** of its own content: the Master points to it, it does not duplicate it.
| Property | Type | Values | Notes |
|----------|------|--------|-------|
| activity | link | `[[Activity]]` | Linked Activity Master — **mandatory** |
| project | link | | Linked project (optional) |
| client | link | `[[Account]]` | Recipient client |
| status | text | draft / review / final / delivered | State of the deliverable |
| delivered_date | date | | Populated when `status: delivered` |

**Non-markdown** deliverables (HTML decks, xlsx, pptx, pdf) live in `08_Attachments/` and must be indexed manually in the `## Materials` section of the Activity Master.

---

## 2-bis. Activity-centric Hierarchy and Content Routing

**Cardinal principle: a piece of information lives in exactly one place.** The Activity (Master) holds state + pointers; the detail lives in the child notes (deliverables, meetings, support notes), which declare the link via the `activity` property.

Routing matrix — when processing new content (inbox, meeting, chat):

| Captured content | Where it goes | What reaches the Master |
|---|---|---|
| Open point / open question / blocking point | **Only** the Master's `## Open Points` | — (it's already there) |
| Pending task for Daniel (email, review, follow-up) | **Only** the Master's `## Tasks` | — |
| Decision made | A row in the Master's `## Log` + an update to the impacted deliverable | 1-line summary |
| Feedback on a deliverable | If specific → directly an Open Point; if articulated → linked `type: note` | OP + link |
| Detailed technical content | In the deliverable (if client-facing) or in a `type: note` | only a link in `## Materials`/`## Notes` |
| Meeting minute | `05_Meetings/` (`type: meeting`) | open points, tasks and decisions **extracted** |
| Stable context (who's who, constraints, glossary) | The Master's `## Notes`, as schematic bullets | — |

Rules:
1. **Never duplicate** a paragraph between a support note and a deliverable: the support note references, the deliverable incorporates only once a decision is made.
2. Every child note (note/deliverable) MUST have `activity` populated as a link: that is what makes it reachable from the Master's `## Materials` index.
3. Open points NEVER go inside deliverables nor scattered across support notes: they stay only in the Master's Open Points table (the deliverable may state assumptions, but the open point lives in the Master).
4. To find information about an activity: start from the Master → `## Materials` → the relevant child note.

---

## 3. Naming Conventions

Principle: the note's type should be recognizable **from the file name alone**, especially when many notes are open across Obsidian's tabs. For new operational notes use short, stable prefixes, without spaces.

Mandatory prefixes for operational notes:
- `ACT-` = Activity Master (`type: activity`)
- `DEL-` = markdown Deliverable (`type: deliverable`)
- `NOTE-` = Support/working note (`type: note`)
- `MTG-` = Meeting minute (`type: meeting`)

General rules:
1. **No spaces** in new file names: use `-`, `_` or `.` as delimiters. Recommended default: kebab-case with `-`.
2. After the prefix, include `Client`/`Context` where possible and then the concise subject.
3. The prefix serves navigation and tabs; the `#` heading can stay more readable, even without the prefix.
4. When an agent renames an existing note, it must update every affected wikilink/link property. Massive retrofitting happens only on request or for active operational notes, not automatically across the whole archive.

| Type | File Name Format | Example |
|------|------------------|---------|
| Daily | `YYYY-MM-DD` | `2026-07-13` |
| Project | Descriptive name | `Acme Data Platform Migration` |
| Activity | `ACT-Client-Subject` | `ACT-Acme-Lakehouse-MVP` |
| Meeting | `MTG-YYYY-MM-DD-Client-Title` | `MTG-2026-06-13-Acme-Weekly-Sync` |
| Account | Client name | `Acme Corporation` |
| People | `Name Surname` | `Jane Doe` |
| Note | `NOTE-Client-Subject` | `NOTE-Globex-CDP-Architecture-Notes` |
| Deliverable | `DEL-Client-Subject-Type` | `DEL-Acme-Lakehouse-MVP-Proposal` |

---

## 4. Editing Rules

1. **Properties**: ALWAYS use the property names defined in this document
2. **Language**: English as the default, established terms kept in their original form
3. **Summaries**: short and operational, 2-3 sentences max
4. **Links**: preserve `[[Obsidian links]]` when you rename or move notes
5. **Tasks**: every task is a checkbox with `#task` and lives **inside an Activity** (or, residually, in a project note). Owner via `[owner::Name]`, dates/priorities/dependencies with the Tasks-plugin syntax
6. **Activity**: create a note in `04_Activities` for every multi-day or recurring unit of work; always link `client` (even `[[Internal]]`) and, if relevant, `project`
7. **Routing**: respect the routing matrix (§2-bis) — open points and tasks only in the Master, detail in the child notes, never duplicate
8. **Inline Dataview**: use `= this.property` to show inline values from the frontmatter
9. **Dataview queries**: use ```dataview blocks for dynamic lists and tables

---

## 5. Rules for AI Agents

### Ingestion (capturing new information)
1. If the user provides raw information, categorize and route it automatically, organizing the work around **Activities** and applying the **routing matrix** (§2-bis)
2. Check whether the activity already exists in `04_Activities`; if you are not sure it is new, **ask Daniel for confirmation with the `question` tool** before creating it
3. If new items are detected (Projects, People, Accounts) or activity details are missing (`client`, `project`, dates, description), ask Daniel with the `question` tool
4. Update `last_update` on project notes when status changes materially
5. After processing a meeting, set `follow_up_status: processed` and link the Activity (`meeting`); extract open points, tasks and decisions to the Master
6. When you create or update a deliverable (also via Archie/Friday): `type: deliverable` frontmatter, `activity` populated, `status` up to date; if non-markdown, index it in the Master's `## Materials`

### Retrieval (recovering information)
1. To find information about an activity, start from the Master in `04_Activities` → `## Open Points` / `## Materials` → child note
2. To find general information, search first in the relevant project/account
3. Use Dataview queries when an aggregated view is needed
4. Do not duplicate information: link to existing notes

### Daily Workflow
- **Morning** (`/obs.morning`): start from the ongoing/on-hold Activities, identify open tasks and blocking points, propose a plan+goals (confirm with `question`), track in the daily note
- **End of day** (`/obs.eod`): process the inbox, verify the daily plan, update the state of Activities and tasks, update projects, fill in End of Day
- **Inbox processing** (`/obs.inbox`): Activity-centric flow — verify/create the Activity, fill in the details, create tasks with interdependencies

### General Rules
- Keep the system light: do not add folders, properties or types without a clear benefit
- Do not create empty files or placeholders
- Preserve existing content when you update a note
- Use the table format for structured data, lists for sequences
- Every note must have complete YAML frontmatter
- Notes in `01_Inbox/` with the `ongoing` tag are excluded from the automatic inbox-processing and end-of-day workflows: they must not be processed nor removed automatically

---

## 6. Plugins in Use

| Plugin | Main Use |
|--------|----------|
| **Dataview** | Dynamic queries, dashboards, aggregated views |
| **Templater** | Templates with auto-fill for new notes |
| **Tasks** | Cross-vault checkbox management with dates |
| **Bases** | Filterable table views (Activities, Projects) |
| **Excalidraw** | Schematics and diagrams |

---

## 7. AI Integration — Access Method

The AI accesses the vault's operational content through **direct access to the markdown files**. This guarantees:
- Full compatibility with the supported tools: **OpenCode** (master), **Claude Code**, **Kilo**
- Bases work correctly because they use standard YAML properties in the frontmatter
- Obsidian stays the authoritative source for state, tasks, open points, meetings, deliverables and projects

### Interactive question tool — name by environment

The prompts and commands refer to the interactive question tool as `question` (OpenCode's name). The same tool is named differently per tool:

| Tool | Question tool name |
|---|---|
| OpenCode | `question` |
| Kilo | `question` |
| Claude Code | `AskUserQuestion` |

`sync-agents.mjs` rewrites the token automatically when it generates the Claude Code agent/command files, so each tool sees the correct name. When in doubt, use whatever interactive question tool your environment exposes.

### Agent config — single source and sync

The configuration of agents and commands has **a single authoritative source: `.opencode/`**:
- `.opencode/opencode.json` — agent metadata (mode, description, temperature, permissions)
- `.opencode/.prompts/<name>.md` — the prompt body of each agent
- `.opencode/commands/<name>.md` — the body of the slash commands

Directly selectable agents:
- **Jarvis** — the default agent for operational vault management, routines and deliverable coordination.
- **Socrates** — directly selectable agent for dialogic brainstorming. It can read the vault as context, but it does not modify files, does not create tasks and does not automatically turn ideas into activities. It favors progressive questions and understandable language; it converges only on Daniel's explicit request.

The **Kilo** (`.kilo/`) and **Claude Code** (`.claude/`, `CLAUDE.md`) configs are **generated automatically** and must never be edited by hand (they carry an `AUTO-GENERATED` header).

**Operating rule:** every change to prompts, agents or commands is made only in `.opencode/`; then regenerate with:

```bash
node 00_System/AI/sync-agents.mjs
```

The script propagates the bodies and metadata to Kilo and Claude Code, aligns the subagents' `task` permissions in `kilo.json` and rebuilds `CLAUDE.md`. After regeneration, restart the tool to load the changes.

### MCP tools, search and diagrams

Beyond `memory` (project-scoped), the agents can use additional MCP servers for search, vendor documentation and diagrams. **These MCPs are NOT versioned in the repo**: they must be configured at the **user/global** scope of each tool. Reason: they contain API keys and machine-specific absolute paths, which must not end up in the vault.

Indicative matrix (MCP → purpose → agents that benefit):

| MCP | Purpose | Agents |
|---|---|---|
| `websearch` / `webfetch` | General search and page reading (built into the tools) | all |
| `Parallel-Web-Search` | Multi-source parallel search | jarvis, socrates, archie, friday |
| `context7` | Library/framework documentation | archie, socrates |
| `aws-docs` / `aws-api` | AWS services: features, limits, pricing, best practices | archie, socrates |
| `drawio` / `excalidraw` | Architecture diagrams and schematics | archie, friday |
| `markitdown` | PDF/Office → markdown conversion | jarvis |

**Availability and fallback rule.** MCPs may not be present in the current session (it depends on the tool and its user config). Agents **must not block**: if an MCP is unavailable, they use the closest fallback and flag the limitation to Daniel.
- Search: `Parallel-Web-Search` → `websearch`.
- Diagrams: `drawio`/`excalidraw` MCP → `excalidraw-diagram` skill → flag the gap.
- Documentation: `context7`/`aws-docs` → `websearch` + source citation.

**Secret hygiene.** API keys must never be stored in cleartext in a versioned file. In the tool's user config use interpolation from environment variables (e.g. `{env:CONTEXT7_API_KEY}` in opencode) and export the variables in the shell.


| Command | Purpose |
|---------|---------|
| `/obs.morning` | Morning routine: daily note + priorities |
| `/obs.eod` | End of day: summary + updates + priorities |
| `/obs.weekly` | Weekly review: retrospective, stagnant open points, priorities |
| `/obs.inbox` | Process and route content from the inbox |
| `/obs.meeting` | Create a new meeting note |
| `/obs.status` | Quick overview of active projects |
| `/obs.new-project` | Create a new project note |
| `/playground` | Generate a self-contained interactive HTML playground |
