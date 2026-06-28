---
type: system
tags:
  - system
  - view
---

# Meeting Log

## All Meetings
```dataview
TABLE date, meeting_type, project, participants, follow_up_status
FROM "05_Meetings"
WHERE type = "meeting"
SORT date DESC
```

## To Process
```dataview
TABLE date, meeting_type, project
FROM "05_Meetings"
WHERE type = "meeting" AND follow_up_status = "pending"
SORT date ASC
```

## By Project
```dataview
TABLE WITHOUT ID project AS "Project", length(rows) AS "# Meetings", rows.file.link AS "Meetings"
FROM "05_Meetings"
WHERE type = "meeting"
GROUP BY project
SORT project ASC
```
