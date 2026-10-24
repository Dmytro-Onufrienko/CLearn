The compiler replaced the `if` with `||` by two branch-free flags and an `orrs` — fewer jumps that way. Reading assembly comes down to finding the loop, its counter and what accumulates.
