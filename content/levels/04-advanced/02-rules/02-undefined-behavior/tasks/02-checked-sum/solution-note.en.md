A check before the operation does not overflow itself and gives the compiler no right to remove it. In C23 `ckd_add(&s, s, x)` does the same.
