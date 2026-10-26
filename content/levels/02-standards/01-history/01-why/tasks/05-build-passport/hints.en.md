## Direction

Read the flags one by one with `scanf("%63s", …)` and remember only the standard name in effect and the `pedantic` flag.

## Key idea

"The last one wins" means each `-std=` or `-ansi` just overwrites the stored name. The initial value is `gnu17`. The name only needs parsing at the end of the line.

## Near solution

`char std[64] = "gnu17";` in the loop: `-std=` → `strcpy(std, tok + 5)`, `-ansi` → `strcpy(std, "c89")`; after the loop, the prefix `gnu` or `c` and a table of numbers `89 90 99 11 17 18 23`.
