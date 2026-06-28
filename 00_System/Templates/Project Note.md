---
type: project
wbs: 
status: active
health: green
priority: p2
client: 
owner: Daniel Lacemore
created: <% tp.date.now("YYYY-MM-DD") %>
last_update: <% tp.date.now("YYYY-MM-DD") %>
next_milestone: 
economic_estimate: 0
wbs_total: 0
consumed: 0
etc_amount: 0
balance: 0
tags:
  - project
---

# <% tp.file.title %>

## Status Snapshot
| Field | Value |
|-------|-------|
| WBS | `= this.wbs` |
| Status | `= this.status` |
| Health | `= this.health` |
| Priority | `= this.priority` |
| Client | `= this.client` |
| Next Milestone | `= this.next_milestone` |
| Last Update | `= this.last_update` |

## Description


## Economics
| Item | Amount |
|------|--------|
| Initial Estimate | `= this.economic_estimate` |
| Total WBS Value | `= this.wbs_total` |
| Consumed | `= this.consumed` |
| ETC | `= this.etc_amount` |
| Balance | `= this.balance` |

## Milestones
- [ ] 

## Blockers


## Linked Activities
```dataview
TABLE status, priority, owner, due_date FROM "04_Activities" WHERE type = "activity" AND contains(project, this.file.name) AND status != "completed" AND status != "cancelled" SORT status ASC, due_date ASC
```

## Open Tasks (from the Activities)
```dataview
TASK FROM "04_Activities" WHERE contains(project, this.file.name) AND !completed
```

## Key Decisions
| Date | Decision | Context |
|------|----------|---------|
|      |          |         |

## Stakeholders
| Name | Role | Notes |
|------|------|-------|
|      |      |       |

## Activity Log
<!-- Automatic and manual updates -->

---
### Linked Notes
```dataview
LIST FROM "06_Notes" WHERE contains(project, this.file.name) SORT file.cday DESC
```

### Recent Meetings
```dataview
TABLE date, meeting_type, follow_up_status FROM "05_Meetings" WHERE contains(project, this.file.name) SORT date DESC LIMIT 10
```
