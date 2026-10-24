Two pointers plus two monotonic deques: every index enters and leaves each deque once, so O(n). The difference is computed in `int64_t`: `10⁹ − (−10⁹)` does not fit in `int32_t`.
