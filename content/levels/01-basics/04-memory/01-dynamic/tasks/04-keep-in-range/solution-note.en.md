Count, allocate exactly that much, copy — the usual way to return an array from a function. The caller frees it; `free(NULL)` is safe, so an empty result breaks nothing.
