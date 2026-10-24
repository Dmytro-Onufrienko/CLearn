## Direction

Find the loop: label `.LBB0_2`, the step `adds r0, r0, #2` (the next `int16_t`), the counter `subs r1, r1, #1`. The result accumulates in `r3`.

## Key idea

Each iteration has two flags: `r7` = 1 if `a[i] < −limit`; `r6` = 1 if `limit < a[i]`. `orrs` combines them, `adds` adds to the counter.

## Near solution

It counts the elements outside `[−limit, limit]`: `if (a[i] > limit || a[i] < -limit) count++;`.
