Three reversals rotate in O(n) time and O(1) memory. Simpler versions lose: shifting by one position k
times is O(n · k), copying into a temporary array costs O(n) memory (on a microcontroller with 16 KB of RAM that may
be all there is). `k %= n` is required: without it k = 10⁹ goes out of the array's bounds.
