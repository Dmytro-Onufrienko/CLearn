## Direction

Add into a local `int32_t`, not straight into `*out`: then on overflow `*out` stays unchanged.

## Key idea

`ckd_add(&acc, acc, v[i])` returns `true` if the sum does not fit the type of `acc` — then `return false` at once. Do the `out == nullptr` check at the very start.

## Near solution

`if (out == nullptr || (v == nullptr && n > 0)) return false; int32_t acc = 0; for (…) if (ckd_add(&acc, acc, v[i])) return false; *out = acc; return true;`
