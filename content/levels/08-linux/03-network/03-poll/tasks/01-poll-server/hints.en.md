## Direction

An array of `struct pollfd`: element 0 is `listen_fd`, then the clients. One `poll(p, n, -1)` per loop iteration.

## Key idea

A ready `listen_fd` → `accept` and add to the array. A ready client → `read`: more than 0 — send those bytes back, 0 or −1 — `close` and remove from the array (move the last element into its place).

## Near solution

A loop `while (accepted < clients || open > 0)`; after removing element `i` do `i--` to check the moved one.
