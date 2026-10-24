## Direction

Two pointers: the right end moves forward, the left catches up while the window is unstable.

## Key idea

You need the maximum and minimum of a window that changes on both sides: two monotonic deques as in the sliding maximum — decreasing for the maximum, increasing for the minimum.

## Near solution

While `a[max_front] - a[min_front] > d` (compute in `int64_t`!) do `left++` and drop indices `< left` from the deque heads. The answer is the largest `right - left + 1`.
