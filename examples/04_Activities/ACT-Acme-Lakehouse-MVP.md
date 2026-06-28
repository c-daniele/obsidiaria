---
type: activity
status: ongoing
priority: p1
client: "[[Acme Corporation]]"
project: "[[Acme Data Platform Migration]]"
owner: Daniel Lacemore
start_date: 2026-05-12
due_date: 2026-07-15
completed_date: 
waiting_for: 
recurrence: 
meeting: "[[MTG-2026-06-13-Acme-Weekly-Sync]]"
created: 2026-05-12
created_by: AI
last_modified_by: AI
sample: true
tags:
  - activity
---

# ACT-Acme-Lakehouse-MVP

## Description
Stand up the MVP lakehouse for Acme's supply-chain domain on Databricks + Unity Catalog, and produce the proposal for the enterprise rollout. Single client-facing deliverable plus the landing-zone design.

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
| ID | Point | Blocking for | Status | Expected from / by |
|----|-------|--------------|--------|--------------------|
| OP1 | Acme security must approve the landing-zone (VPC, SCP) design | MVP go-live | 🔴 open | Mark Lee, by 2026-06-27 |
| OP2 | Confirm whether Unity Catalog is enabled on Acme's Databricks workspace | Data governance setup | 🟡 in-progress | Acme platform team, by 2026-06-25 |
| OP3 | Budget ceiling for the enterprise rollout phase | Proposal estimate | ✅ closed | Jane Doe — €320k confirmed 2026-06-13 |

## Tasks
- [ ] Incorporate the confirmed budget into the rollout proposal #task [owner::Daniel] 📅 2026-06-24 ⏫ 🆔 prop-est
- [ ] Draft the landing-zone design and send to Acme security #task [owner::Daniel] 📅 2026-06-26 🔼 ⛔ prop-est
- [ ] Chase Mark Lee on the security review slot #task [owner::Daniel] 📅 2026-06-23 🔼
- [x] Confirm enterprise rollout budget with Jane ✅ 2026-06-13 #task [owner::Daniel]

## Materials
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
- `08_Attachments/Presentations/acme-lakehouse-mvp-deck.html` — readout deck for the 2026-06-20 steering

## Notes
- Acme already runs Spark on-prem; Databricks chosen to reuse those skills.
- MVP scope is supply-chain only; do not let it creep into finance this phase.

## Log
| Date | Update |
|------|--------|
| 2026-05-12 | Activity created |
| 2026-06-13 | Rollout budget confirmed at €320k (OP3 closed); proposal estimate unblocked |
