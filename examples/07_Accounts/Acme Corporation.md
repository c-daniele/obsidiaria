---
type: account
status: active
industry: Manufacturing
main_contact: "[[Jane Doe]]"
created: 2026-05-04
last_update: 2026-06-13
sample: true
tags:
  - account
---

# Acme Corporation

## Overview
- **Industry:** `= this.industry`
- **Status:** `= this.status`
- **Main Contact:** `= this.main_contact`

## Org Chart & Key People
| Name | Role | Notes |
|------|------|-------|
| [[Jane Doe]] | VP Data & Analytics | Economic buyer for the platform program |
| Mark Lee | Lead Data Engineer | Day-to-day technical counterpart |

## Credentials & Access
> ⚠️ Do not store passwords in cleartext. Use references to a password manager.

| System | Username | Notes |
|--------|----------|-------|
| Acme AWS sandbox | daniel.lacemore@ext | SSO via Acme Okta — see 1Password "Acme" vault |

## Linked Projects
```dataview
TABLE status, health, priority FROM "03_Projects" WHERE contains(client, this.file.name) SORT status ASC
```

## Linked Activities
```dataview
TABLE status, priority, project, due_date FROM "04_Activities" WHERE type = "activity" AND contains(client, this.file.name) AND status != "completed" AND status != "cancelled" SORT status ASC, due_date ASC
```

## Notes
- Strategic account: actively expanding from a single MVP into an enterprise data platform.
