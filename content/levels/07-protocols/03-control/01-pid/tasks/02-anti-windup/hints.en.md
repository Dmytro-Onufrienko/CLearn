## Direction

Compute the output with the integral candidate, and keep the candidate only when it does not drive the output further into saturation.

## Key idea

The "further into saturation" condition: the output is past a limit and the error has the same sign. If the error already pulls back, integrating is fine.

## Near solution

`int64_t cand = p->integral + (int64_t)p->ki * e; int64_t u = (… + cand + d) >> 16; if ((u > max && e > 0) || (u < min && e < 0)) u = (… + p->integral + d) >> 16; else p->integral = cand;`
