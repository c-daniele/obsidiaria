---
type: project
wbs: ACM-2026-014
status: active
health: amber
priority: p1
client: "[[Acme Corporation]]"
owner: Daniel Lacemore
created: 2026-05-06
last_update: 2026-06-13
next_milestone: 2026-07-15
economic_estimate: 320000
wbs_total: 320000
consumed: 88000
etc_amount: 210000
balance: 22000
sample: true
tags:
  - project
---

# Acme Data Platform Migration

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
Migrate Acme's on-prem analytics estate to a governed lakehouse, starting with an MVP on a single high-value domain (supply-chain) before scaling to the enterprise.

## Economics
| Item | Amount |
|------|--------|
| Initial Estimate | `= this.economic_estimate` |
| Total WBS Value | `= this.wbs_total` |
| Consumed | `= this.consumed` |
| ETC | `= this.etc_amount` |
| Balance | `= this.balance` |

## Milestones
- [x] Discovery & target architecture sign-off
- [ ] MVP lakehouse live on supply-chain domain
- [ ] Enterprise rollout plan approved

## Blockers
- Awaiting Acme security review of the landing-zone design (see linked Activity open points).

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
| 2026-05-20 | Lakehouse on Databricks + Unity Catalog | Best fit for Acme's existing Spark skills |
| 2026-06-10 | Start with supply-chain domain only | De-risk MVP, fastest path to value |

## Stakeholders
| Name | Role | Notes |
|------|------|-------|
| [[Jane Doe]] | VP Data & Analytics | Sponsor |
| Mark Lee | Lead Data Engineer | Technical owner |

## Activity Log
- 2026-06-13 — Health moved to amber pending security review of the landing zone.

---
### Linked Notes
```dataview
LIST FROM "06_Notes" WHERE contains(project, this.file.name) SORT file.cday DESC
```

### Recent Meetings
```dataview
TABLE date, meeting_type, follow_up_status FROM "05_Meetings" WHERE contains(project, this.file.name) SORT date DESC LIMIT 10
```
