---
type: system
tags:
  - system
  - view
---

# Open Tasks — Drill-down on the Activities

> Tasks live as `#task` checkboxes inside the Activities in `04_Activities`. This view aggregates them for drill-down. The Dashboard shows the Activities; here you go down to the single task.

## By Activity
```tasks
not done
path includes 04_Activities
group by function task.file.link
hide backlinks
hide edit button
```

## Due (next 7 days)
```tasks
not done
path includes 04_Activities
due before in 8 days
sort by due
hide backlinks
hide edit button
```

## Blocked (unresolved dependencies)
```tasks
not done
path includes 04_Activities
is blocked
hide backlinks
hide edit button
```

## By Owner
```dataview
TASK
FROM "04_Activities"
WHERE !completed
GROUP BY owner
```

## Recently Completed
```tasks
done
path includes 04_Activities
sort by done reverse
limit 25
hide backlinks
hide edit button
```
