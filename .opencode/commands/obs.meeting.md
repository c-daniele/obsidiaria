---
description: Create a new meeting note
---
Create a new meeting note in Daniel's vault.

## Procedure

1. **Ask Daniel**: title, participants, linked project (if applicable), type (internal / client / workshop / 1-1).
2. **Create the file** in `05_Meetings/` named `MTG-YYYY-MM-DD-Client-Title.md` (Meeting Note template), without spaces.
3. **Fill in the frontmatter** with the template properties.
4. **Organize the raw notes** into the sections: Notes, Decisions, Action Items, Project Updates.
5. **Extraction to the Activity Master** (creating or updating it, see `/obs.inbox`):
   - **Action Items** → `#task` in the Activity's `## Tasks`: `- [ ] description #task [owner::Name] 📅 YYYY-MM-DD`.
   - **Open points / open questions** that emerged in the meeting → the Activity's `## Open Points` table (the single home).
   - **Decisions** → a row in the Activity's `## Log` (+ an update to the impacted deliverable, if it exists).
   - Set `meeting` on the Activity to link it to the minute. The meeting note stays concise: the operational detail lives in the Master and the child notes.

Consult `00_System/System Guide.md` for properties and conventions. Language: English.
