---
type: people
company: Acme Corporation
role_title: VP Data & Analytics
email: jane.doe@acme.example
phone: 
created: 2026-05-04
last_update: 2026-06-13
sample: true
tags:
  - people
---

# Jane Doe

## Info
- **Company:** `= this.company`
- **Role:** `= this.role_title`
- **Email:** `= this.email`
- **Phone:** `= this.phone`

## Things to Remember
- Economic buyer and sponsor for the platform program.
- Prefers concise readouts; cares about auditability and lineage.

## Recent Interactions
```dataview
TABLE date, meeting_type FROM "05_Meetings" WHERE contains(participants, this.file.name) SORT date DESC LIMIT 10
```

## Notes & AI Memories
- 2026-06-13: Confirmed the €320k rollout budget ceiling.
