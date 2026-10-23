## Direction

Swap the first with the last, the second with the second to last…

## Key idea

Two indices moving towards each other; stop when they meet. Walking the whole array swaps every pair twice and puts it back.

## Near solution

`for (int i = 0, j = n - 1; i < j; i++, j--) { int t = a[i]; a[i] = a[j]; a[j] = t; }`
