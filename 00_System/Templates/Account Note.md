---
type: account
status: active
industry: 
main_contact: 
created: <% tp.date.now("YYYY-MM-DD") %>
last_update: <% tp.date.now("YYYY-MM-DD") %>
tags:
  - account
---

# <% tp.file.title %>

## Overview
- **Industry:** `= this.industry`
- **Status:** `= this.status`
- **Main Contact:** `= this.main_contact`

## Org Chart & Key People
| Name | Role | Notes |
|------|------|-------|
|      |      |       |

## Credentials & Access
> ⚠️ Do not store passwords in cleartext. Use references to a password manager.

| System | Username | Notes |
|--------|----------|-------|
|        |          |       |

## Linked Projects
```dataview
TABLE status, health, priority FROM "03_Projects" WHERE contains(client, this.file.name) SORT status ASC
```

## Linked Activities
```dataview
TABLE status, priority, project, due_date FROM "04_Activities" WHERE type = "activity" AND contains(client, this.file.name) AND status != "completed" AND status != "cancelled" SORT status ASC, due_date ASC
```

## Notes
