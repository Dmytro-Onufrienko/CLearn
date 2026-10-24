## Direction

Keep the maximum candidates in a double-ended queue (deque) — indices whose values decrease.

## Key idea

A new element pushes out from the tail everything smaller or equal — those can never become the maximum. Remove from the head the index that left the window.

## Near solution

The deque is an array of n indices with `head`, `tail`. For each i: pop from the tail while `a[dq[tail-1]] <= a[i]`, push i, if `dq[head] <= i - k` then `head++`; when `i + 1 >= k`, write `a[dq[head]]`.
