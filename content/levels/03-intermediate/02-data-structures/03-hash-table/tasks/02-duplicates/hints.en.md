## Direction

A set of seen numbers with O(1) lookup — an open-addressing hash table of `uint32_t`.

## Key idea

Number 0 is possible too, so "empty slot" is a separate flag, not the value 0. Keep an occurrence counter per number: print only when it becomes 2.

## Near solution

A hash for an integer: `(uint32_t)(x * 2654435761u) >> (32 - bits)` (Knuth's multiplicative hash) — table size `1 << bits` ≥ 2n.
