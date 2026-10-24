## Direction

No array is needed at all: the minimum, maximum and sum can be computed while reading.

## Key idea

Start `min` and `max` from the first value; compute the checksum in `uint32_t` — unsigned overflow is defined.

## Near solution

`uint32_t sum = 0; … sum += (uint32_t)x;` and print `%08lx` with `(unsigned long)sum`.
