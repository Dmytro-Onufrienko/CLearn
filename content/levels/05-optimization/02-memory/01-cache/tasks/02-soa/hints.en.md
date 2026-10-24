## Direction

Pass over `r->value` and read `r->id[i]` only for the selected ones.

## Key idea

`|value|` for `INT32_MIN` does not fit in `int32_t` — compare without the absolute value: `v > limit || v < -limit`.

## Near solution

`size_t k = 0; for (size_t i = 0; i < r->n; i++) { int32_t v = r->value[i]; if (v > limit || v < -limit) out[k++] = r->id[i]; } return k;`
