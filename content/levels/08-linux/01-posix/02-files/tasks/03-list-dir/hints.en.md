## Direction

`opendir` → `readdir` in a loop → `closedir`. For each entry build the full path and call `stat`.

## Key idea

The order of `readdir` is arbitrary — collect the entries in an array and sort with `qsort` and `strcmp`. Check the type with `S_ISREG(st.st_mode)`: that filters out `.`, `..` and `archive`.

## Near solution

`snprintf(full, sizeof full, "%s/%s", path, e->d_name); if (stat(full, &st) != 0 || !S_ISREG(st.st_mode)) continue;`
