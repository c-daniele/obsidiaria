---
description: End of day - process inbox, verify plan, update Activities and tasks
---
Run the end-of-day routine for Daniel's vault.

## Procedure

1. **Process the inbox** as usual (see `/obs.inbox`), **excluding** the notes tagged `ongoing`.
2. **Read today's daily note** in `02_Daily/` and **verify the plan/goals** set this morning: what was done, what remained open.
3. **Identify the notes touched today** in `05_Meetings/`, `03_Projects/`, `04_Activities/`, `06_Notes/`, `01_Inbox/` (ignore the `ongoing` inbox notes).
4. **Update Activities and tasks**:
   - Check off the completed `#task`s (`✅ YYYY-MM-DD`); real tasks are only the checkboxes with `#task`.
   - Update the `status` of the Activities (`ongoing`/`on-hold`/`completed`), set `completed_date` if completed and `waiting_for` if blocked.
5. **Review the Open Points** of the Activities touched today: close the resolved ones (status `✅ closed` + a resolution row in the `## Log` + an update to the impacted deliverable), add the new ones that emerged during the day.
6. **Update the deliverables iterated today**: consistent `status` (`draft`/`review`/`final`/`delivered`), `delivered_date` if delivered; verify they are indexed in the Master's `## Materials`.
7. **Update the impacted project notes**: status, `Activity Log` (append-only), `Key Decisions` (append-only), `last_update`.
8. **Process the meetings** with `follow_up_status: pending`: extract action items (→ `#task` in the Activity), open points (→ `## Open Points`) and decisions (→ `## Log`), then set `follow_up_status: processed`.
9. **Fill in the End of Day section** of the daily note: **Summary** (max 5 bullets), **Relevant Updates**, **Priorities for the Coming Days**.
10. **Set** `day_status: closed` in the daily note.

Consult `00_System/System Guide.md` for properties and conventions. Language: English.
