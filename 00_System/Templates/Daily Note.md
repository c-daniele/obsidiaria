---
type: daily
date: <% tp.date.now("YYYY-MM-DD") %>
day_status: planning
created: <% tp.date.now("YYYY-MM-DD") %>
created_by: AI
last_modified_by: AI
tags:
  - daily
---

# <% tp.date.now("dddd DD MMMM YYYY", 0, tp.file.title, "YYYY-MM-DD") %>

## Plan for the Day
### Top 3 Priorities
1. 
2. 
3. 

### Focus & Goals
<!-- Main goal of the day (filled in by /obs.morning, confirmed by Daniel) -->

## Activities in Focus
<!-- Activities to work on today + selected tasks (from /obs.morning) -->

## Blockers & Escalation
<!-- Blocked tasks (⛔), on-hold Activities, dependencies on third parties -->

## Meetings of the Day
| Time | Meeting | Project | Notes |
|------|---------|---------|-------|
|      |         |         |       |

## Notes of the Day
<!-- Free notes, ideas, quick updates -->


## Tasks Completed Today
```tasks
done on <% tp.date.now("YYYY-MM-DD") %>
path includes 04_Activities
hide backlinks
hide edit button
```

## End of Day
### Summary
<!-- Filled in by the /obs.eod command -->

### Relevant Updates
<!-- Filled in by the /obs.eod command -->

### Priorities for the Coming Days
<!-- Filled in by the /obs.eod command -->

---
> **Ongoing Activities**
> ```dataview
> TABLE status, client, due_date FROM "04_Activities" WHERE type = "activity" AND status = "ongoing" SORT due_date ASC
> ```
> **Notes created today**
> ```dataview
> LIST FROM "" WHERE file.cday = date("<% tp.date.now("YYYY-MM-DD") %>") AND file.path != this.file.path SORT file.name ASC
> ```
