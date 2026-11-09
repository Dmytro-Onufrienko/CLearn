## Напрям

`switch (m->type)` з гілкою на кожен відомий тип і `default` для решти.

## Ключова ідея

Кожна гілка читає лише «свій» член union: `m->as.gps`, `m->as.millivolts`, `m->as.flags`. Наприкінці
кожної гілки — `break`, інакше виконання «провалиться» в наступну.

## Майже рішення

`case MSG_BATTERY: if (m->as.millivolts < s->min_mv) s->min_mv = m->as.millivolts; break; case MSG_STATUS: s->flags |= m->as.flags; break; default: s->unknown++; break;`
