## Direction

Read the first waypoint into a variable `best` and compare the rest with it one at a time.

## Key idea

A structure can be assigned as a whole: `best = p;` copies all fields. Do not start from altitude 0, all waypoints may be below zero. To keep the first among equals compare strictly: `p.alt > best.alt`.

## Near solution

`scanf("%d %d", &best.id, &best.alt); for (…) { scanf("%d %d", &p.id, &p.alt); if (p.alt > best.alt) best = p; }`
