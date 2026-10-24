## Direction

A semaphore is just a bounded counter; a mutex an owner and a depth.

## Key idea

Between "read count" and "write count − 1" an interrupt with `give` may come — its change would be lost. Hence `__disable_irq()` around these two steps.

## Near solution

`mutex_unlock`: `if (m->owner != task) return false; if (--m->depth == 0) m->owner = -1; return true;`
