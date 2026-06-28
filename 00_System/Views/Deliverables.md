---
type: system
created: 2026-06-12
created_by: AI
last_modified_by: AI
tags:
  - system
  - view
---

# Deliverables — Cross-cutting View

> All client-facing deliverables (`type: deliverable` in `06_Notes/`), to answer "where is proposal X?" without going through the Activity. The authoritative source of the content is the deliverable; open points and tasks live in the linked Activity Master.

## In progress (draft / review)
```dataview
TABLE WITHOUT ID file.link AS "Deliverable", client AS "Client", activity AS "Activity", status AS "Status", created AS "Created"
FROM "06_Notes"
WHERE type = "deliverable" AND (status = "draft" OR status = "review")
SORT created DESC
```

## Ready (final, not yet delivered)
```dataview
TABLE WITHOUT ID file.link AS "Deliverable", client AS "Client", activity AS "Activity", created AS "Created"
FROM "06_Notes"
WHERE type = "deliverable" AND status = "final"
SORT created DESC
```

## Delivered
```dataview
TABLE WITHOUT ID file.link AS "Deliverable", client AS "Client", activity AS "Activity", delivered_date AS "Delivered"
FROM "06_Notes"
WHERE type = "deliverable" AND status = "delivered"
SORT delivered_date DESC
```

## Anomalies (no activity or no status)
```dataview
TABLE WITHOUT ID file.link AS "Deliverable", client AS "Client", status AS "Status"
FROM "06_Notes"
WHERE type = "deliverable" AND (!activity OR !status)
SORT file.name ASC
```
