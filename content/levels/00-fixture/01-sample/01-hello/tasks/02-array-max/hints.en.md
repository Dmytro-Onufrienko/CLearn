## Direction

Walk the array once, keeping the largest value.

## Key idea

Start the maximum at the first element, not at 0: the numbers can be negative.

## Near solution

`int m = a[0];` and a loop from 1 with `if (a[i] > m) m = a[i];`.
