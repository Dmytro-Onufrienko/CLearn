`dup`/`dup2` is what a shell does for `>` and `2>&1`. The two `fflush` calls mark the border between the buffered `stdio` level and the unbuffered descriptor level.
