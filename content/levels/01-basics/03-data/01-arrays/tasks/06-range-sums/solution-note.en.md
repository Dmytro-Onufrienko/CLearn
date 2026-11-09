Prefix sums trade memory for time: n + 1 numbers in advance, and every query in O(1). The array is shifted
by one (`prefix[0] = 0`) so that `prefix[r + 1] - prefix[l]` also works for l = 0 without a special case. The same
trick gives the average over any window, the number of events in an interval and, in 2D, the sum of any rectangle
of an image.
