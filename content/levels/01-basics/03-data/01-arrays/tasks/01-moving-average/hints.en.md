## Direction

Recounting each window from scratch is n·k steps, and with k = n/4 that is O(n²).

## Key idea

Adjacent windows differ by two elements: when sliding, add the new one and subtract the one that left.

## Near solution

Sum the first k, then `sum += a[i] - a[i - k]` for i from k to n−1 and update the best. The starting "best" is the first window's sum, not 0.
