## Direction

Keep the best k in a **min-heap**: the top is the smallest of them, the "entry threshold".

## Key idea

If a new element is larger than the top, replace the top and sift it down; otherwise skip it. Each step is O(log k).

## Near solution

Put the first k elements into the heap (sifting up). At the end the heap holds the answer: extract the minimum k times and write it into `out` from the end — that gives descending order.
