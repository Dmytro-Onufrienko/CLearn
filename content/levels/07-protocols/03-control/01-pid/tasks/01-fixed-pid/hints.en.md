## Direction

A Q16.16 gain: 32768 = 0.5. The product `kp · e` is in `int64_t`, and only the sum of all the terms is shifted by 16.

## Key idea

The derivative is of the **measurement** with a minus sign, not of the error; on the first step there is no previous measurement.

## Near solution

`int64_t u = ((int64_t)p->kp * e + p->integral + d) >> 16; if (u > p->out_max) u = p->out_max; if (u < p->out_min) u = p->out_min;`
