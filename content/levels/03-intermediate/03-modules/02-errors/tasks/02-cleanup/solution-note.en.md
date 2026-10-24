One exit through `cleanup`, resources initialized to `NULL` and released in reverse order: each new resource adds one line to `cleanup`, and no error path can skip it.
