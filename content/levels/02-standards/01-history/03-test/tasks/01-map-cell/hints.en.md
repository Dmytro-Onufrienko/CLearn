## Direction

The task is two familiar steps: division rounded down and bringing a remainder into a non-negative range.

## Key idea

A separate `floor_div` (correct by 1 when the remainder is non-zero and the signs differ) gives the row and the "raw" column. Then take the column modulo `width` and add `width` if the result is negative.

## Near solution

`long col = floor_div(x, size) % width; if (col < 0) col += width; return floor_div(y, size) * width + col;`
