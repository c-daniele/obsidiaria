---
type: system
tags:
  - system
  - view
---

# Project Portfolio

## All Projects
```dataview
TABLE wbs, status, health, priority, client, owner, next_milestone, last_update, consumed, balance
FROM "03_Projects"
WHERE type = "project"
SORT status ASC, priority ASC, last_update DESC
```

## By Client
```dataview
TABLE WITHOUT ID client AS "Client", length(rows) AS "# Projects", rows.file.link AS "Projects"
FROM "03_Projects"
WHERE type = "project" AND status = "active"
GROUP BY client
SORT client ASC
```
