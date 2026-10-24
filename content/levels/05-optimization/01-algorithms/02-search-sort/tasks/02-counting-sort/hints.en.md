## Direction

Count how many times each value 0…255 appears and rewrite the array.

## Key idea

The counters need a type that holds n: `size_t count[256]`. In `uint8_t` they overflow at just 256 equal bytes.

## Near solution

`size_t count[256] = { 0 }; for (i) count[a[i]]++; size_t k = 0; for (v = 0; v < 256; v++) while (count[v]--) a[k++] = (uint8_t)v;`
