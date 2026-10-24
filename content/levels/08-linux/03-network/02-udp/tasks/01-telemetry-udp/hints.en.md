## Direction

One `recv` is exactly one packet. The number: `pkt[0] << 24 | pkt[1] << 16 | pkt[2] << 8 | pkt[3]`.

## Key idea

An array `seen[1024]` answers "has this number been seen". A duplicate counts neither in `received` nor in `reordered`.

## Near solution

Keep the smallest and the largest numbers; at the end `lost = largest - smallest + 1 - received`. Reordering is a new number smaller than `largest` at the moment it arrives.
