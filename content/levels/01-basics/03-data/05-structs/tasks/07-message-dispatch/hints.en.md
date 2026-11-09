## Direction

`switch (m->type)` with a branch for each known type and `default` for the rest.

## Key idea

Each branch reads only "its" union member: `m->as.gps`, `m->as.millivolts`, `m->as.flags`. End every
branch with `break`, or execution "falls through" into the next one.

## Near solution

`case MSG_BATTERY: if (m->as.millivolts < s->min_mv) s->min_mv = m->as.millivolts; break; case MSG_STATUS: s->flags |= m->as.flags; break; default: s->unknown++; break;`
