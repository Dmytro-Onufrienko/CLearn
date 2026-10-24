## Direction

A structure per thread: `{ array, from, to, sum }`; the thread function gets a pointer to it through `void *`.

## Key idea

Parts of `n / threads`, and the **last** thread takes everything to the end — otherwise the remainder of the division is lost.

## Near solution

`parts[k].to = k == threads - 1 ? n : (k + 1) * chunk;` and after `pthread_join` of all — `total += parts[k].sum`.
