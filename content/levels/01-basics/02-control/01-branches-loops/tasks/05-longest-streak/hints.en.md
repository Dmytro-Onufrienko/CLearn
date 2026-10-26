## Direction

No array is needed: two counters are enough, the length of the current streak and of the best one.

## Key idea

A positive reading extends the current streak, any other resets it. Update the best one after **every** step, not only when a streak breaks, or you miss the streak at the end.

## Near solution

`if (x > 0) cur++; else cur = 0; if (cur > best) best = cur;`
