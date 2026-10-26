## Direction

The remainder of division by 360 drops full turns, but for a negative `deg` it can be negative.

## Key idea

The remainder is always less than 360 in absolute value. If it is negative, add 360 — and the result lands in 0…359 whatever rule for the sign applies.

## Near solution

`long r = deg % 360; if (r < 0) r += 360; return (int)r;`
