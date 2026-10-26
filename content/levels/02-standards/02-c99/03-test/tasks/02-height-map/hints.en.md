## Direction

Read the map into `int (*h)[cols] = malloc(rows * sizeof *h)` — then `h[i][j]` works like a normal two-dimensional array. Blocks start at even `i` and `j`.

## Key idea

The block sum is `h[i][j] + h[i][j+1] + h[i+1][j] + h[i+1][j+1]`. For negative sums `/` rounds towards zero, but you need down: lower the quotient by 1 if the remainder is non-zero and the signs differ.

## Near solution

Loops `for (i = 0; i + 1 < rows; i += 2)` and `for (j = 0; j + 1 < cols; j += 2)`, print `floor_div(sum, 4)`; `free(h)` at the end.
