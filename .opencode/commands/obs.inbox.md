---
description: Process and route the inbox content (Activity-centric flow)
---
Process the inbox content of Daniel's vault, organizing the work around the **Activities** (Master note) and applying the **routing matrix** (System Guide §2-bis).

## Procedure

1. **Read the notes** in `01_Inbox/`, **systematically excluding** those with the frontmatter tag `ongoing` (persistent working notes: don't process or remove them).
2. **For each remaining note**, identify its nature and context: client (Account), project, originating meeting, activity involved.
3. **Activity: does it exist or is it new?**
   - Look in `04_Activities/` for a relevant activity.
   - If **you are not sure** it is a new activity, **ask Daniel for confirmation with the `question` tool** before creating it.
4. **Create/update the Activity** using the `00_System/Templates/Activity Note.md` template. For new Activities use the file name `ACT-Client-Subject` without spaces. Fill in: `client` (always; use `[[Internal]]` if there is no external client), `project` (if relevant), Description, `status`, `start_date`, `due_date`. **If a necessary detail is missing, ask for it with the `question` tool** (don't invent data). If it is recurring, add the `recurring` tag and set `recurrence`.
5. **Apply the routing matrix** to the note content — *a piece of information lives in exactly one place*:

   | Content | Destination |
   |---|---|
   | Open point / open question / blocking point | **Only** the Master's `## Open Points` table (sequential ID, blocking for, expected from/by). If it requires an action from Daniel, also create the `#task` |
   | Pending task | **Only** the Master's `## Tasks`: `- [ ] description #task [owner::Name] 📅 YYYY-MM-DD <⏫/🔼/🔽> [🆔 id] [⛔ dependency-id]`, modeling the interdependencies |
   | Decision made | A row in the Master's `## Log` + an update to the impacted deliverable |
   | Feedback on a deliverable | If specific → an Open Point; if articulated → a linked `type: note` + a summary OP |
   | Detailed technical content | In the deliverable (`type: deliverable`) if client-facing, otherwise a support note (`type: note`); in the Master only the link |
   | Stable context (who's who, constraints) | A schematic bullet in the Master's `## Notes` |

   **Never duplicate** a paragraph between Master, support notes and deliverables: the Master points, the children detail.
6. **Update the status** of the Activity if it already exists (e.g. `ongoing`). If it originates from a meeting minute, set `meeting` and link the meeting note.
7. **Update related notes** (project) if impacted; update the `status` of iterated deliverables.
8. **Final routing**: remove from the inbox only the processed notes.
   - Support content → `06_Notes/` (`type: note`, name `NOTE-Client-Subject`, `activity` populated as a link).
   - Client-facing output → `06_Notes/` (`type: deliverable`, name `DEL-Client-Subject-Type`, Deliverable Note template, `activity` mandatory, consistent `status`).
   - Closed reference → `90_Archive/`.
   - **Do not touch** the `ongoing` notes.
9. **Final check**: every child note created/moved has `activity` populated (otherwise it does not appear in the Master's `## Materials`); the cited non-markdown attachments are indexed in `## Materials`.

Consult `00_System/System Guide.md` for properties and conventions. Language: English.
