---
type: people
company: 
role_title: 
email: 
phone: 
created: <% tp.date.now("YYYY-MM-DD") %>
last_update: <% tp.date.now("YYYY-MM-DD") %>
tags:
  - people
---

# <% tp.file.title %>

## Info
- **Company:** `= this.company`
- **Role:** `= this.role_title`
- **Email:** `= this.email`
- **Phone:** `= this.phone`

## Things to Remember


## Recent Interactions
```dataview
TABLE date, meeting_type FROM "05_Meetings" WHERE contains(participants, this.file.name) SORT date DESC LIMIT 10
```

## Notes & AI Memories
<!-- Updated automatically by the AI based on the meeting notes -->
