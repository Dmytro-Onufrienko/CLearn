## Direction

The key here is the file mode. Recall how `"w"` and `"a"` differ.

## Key idea

`"a"` opens a file for appending: everything written goes to the end, the old contents stay.

## Near solution

`FILE *f = fopen(path, "a"); if (!f) return -1; fprintf(f, "%d %d\n", t, alt); fclose(f); return 0;`
