## Direction

`len − k` samples are copied from `buf + k` to `buf`. The two regions intersect as soon as `k < len − k`.

## Key idea

`memcpy` is declared with `restrict` parameters: it promises the regions do not overlap and may produce garbage on overlapping data. Overlapping regions have `memmove` — it copies as if through a temporary buffer.

## Near solution

`if (k >= len) return 0; memmove(buf, buf + k, (len - k) * sizeof *buf); return len - k;`
