This is Kadane's algorithm — the simplest example of dynamic programming: the answer for position i is
built from the answer for i − 1, and only one number has to be kept. A negative running sum never helps the next
elements, so it is dropped. The trap is starting with `best = 0`: an array of only negative numbers then gets an
empty segment that does not exist.
