## Direction

`static Handler subs[MAX_SUBSCRIBERS]; static int count;` — module state hidden with `static`.

## Key idea

Function pointers can be compared with `==`. To remove while keeping the order, shift the tail of the array one position left.

## Near solution

`for (int j = i; j + 1 < count; j++) subs[j] = subs[j + 1]; count--;` Swapping with the last element would be faster but would change the call order.
