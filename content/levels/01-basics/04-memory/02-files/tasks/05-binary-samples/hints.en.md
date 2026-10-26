## Direction

A binary file is opened in mode `"wb"` and gets the bytes of memory as they are — one call for the whole array.

## Key idea

`fwrite(address, element_size, count, f)` returns how many elements were written. The element size is `sizeof a[0]`, that is 2.

## Near solution

`size_t w = fwrite(a, sizeof a[0], n, f); fclose(f); return w == (size_t)n ? 0 : -1;`
