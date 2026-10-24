## Direction

Declare all resources at the start as `NULL`, and handle each error as `rc = …; goto cleanup;`.

## Key idea

At the `cleanup` label release everything in reverse order: `res_close(out); res_free(buf); res_close(in);` — the wrappers accept `NULL`, so no checks are needed.

## Near solution

Size: `fseek(in, 0, SEEK_END); long size = ftell(in); fseek(in, 0, SEEK_SET);`. Case: `toupper((unsigned char)buf[i])`.
