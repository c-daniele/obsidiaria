---
type: system
created: 2026-04-04
last_modified_by: AI
tags:
  - system
  - dashboard
---

# Dashboard

> Quick operational view. Focus on the **Activities**: drill down to the tasks by opening the single activity. Data updated in real time.

---


## 🟢 Ongoing Activities
![[Activities.base#Ongoing]]

## ⏸️ On-Hold Activities
![[Activities.base#On-Hold]]

## 🔁 Recurring Activities
![[Activities.base#Recurring]]

---

## Active Projects
![[ActiveProjects.base]]

## Projects That Need Attention
```dataview
TABLE status, health, priority, client
FROM "03_Projects"
WHERE type = "project" AND (health = "red" OR health = "amber" OR priority = "p1")
SORT priority ASC
```

## Recent Meetings (Last 7 Days)
```dataview
TABLE date, meeting_type, project, follow_up_status
FROM "05_Meetings"
WHERE type = "meeting" AND date >= date(today) - dur(7 days)
SORT date DESC
```

## Meetings to Process
```dataview
TABLE date, meeting_type, project
FROM "05_Meetings"
WHERE type = "meeting" AND follow_up_status = "pending"
SORT date ASC
```

## Inbox
```dataview
LIST
FROM "01_Inbox"
SORT file.cday DESC
```

## Tools
```dataview
list from #tool
```

---
> *Data updates in real time via Dataview and Bases.*
