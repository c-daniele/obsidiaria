---
type: activity
status: ongoing
priority: p2
client: 
project: 
owner: Daniel Lacemore
start_date: <% tp.date.now("YYYY-MM-DD") %>
due_date: 
completed_date: 
waiting_for: 
recurrence: 
meeting: 
created: <% tp.date.now("YYYY-MM-DD") %>
created_by: AI
last_modified_by: AI
tags:
  - activity
---

# <% tp.file.title %>

<!-- Recommended file naming: ACT-Client-Subject.md -->

## Description
<!-- Objective of the activity in 2-3 sentences. Client always populated (even "Internal"). -->

## Context
| Field | Value |
|-------|-------|
| Client | `= this.client` |
| Project | `= this.project` |
| Status | `= this.status` |
| Priority | `= this.priority` |
| Start | `= this.start_date` |
| Due | `= this.due_date` |
| Source meeting | `= this.meeting` |

## Open Points
<!--
The single home for the open points of the activity and its deliverables.
Statuses: 🔴 open / 🟡 in-progress / ✅ closed.
On closing: status ✅ + a resolution row in the Log + an update to the impacted deliverable.
If an OP requires an action from Daniel, also create the corresponding #task.
-->
| ID | Point | Blocking for | Status | Expected from / by |
|----|-------|--------------|--------|--------------------|

## Tasks
<!--
Task line format (Tasks plugin, tasksPluginEmoji):
- [ ] description #task [owner::Name] 📅 YYYY-MM-DD <prio ⏫/🔼/🔽> [🆔 id] [⛔ dependency-id] [🔁 every ...]
-->

## Materials
<!-- Auto-generated index of child notes (requires `activity` populated as a link). -->
```dataview
TABLE WITHOUT ID file.link AS "Note", type AS "Type", status AS "Status", created AS "Created"
FROM "06_Notes"
WHERE contains(activity, this.file.link)
SORT type DESC, created DESC
```
```dataview
TABLE WITHOUT ID file.link AS "Meeting", date AS "Date", follow_up_status AS "Follow-up"
FROM "05_Meetings"
WHERE contains(file.outlinks, this.file.link) OR contains(activity, this.file.link)
SORT date DESC
```
**Attachments** (non-markdown, manual index):
<!-- - `08_Attachments/...` — description -->

## Notes
<!-- Only schematic summaries and stable context (short bullets). The detail lives in the child notes. -->

## Log
| Date | Update |
|------|--------|
| <% tp.date.now("YYYY-MM-DD") %> | Activity created |
