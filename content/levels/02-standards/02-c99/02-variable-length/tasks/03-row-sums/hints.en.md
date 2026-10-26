## Direction

The parameter `const int m[rows][cols]` is really a pointer to a row of `cols` elements, so `m[i][j]` already computes the right address. The sizes must come earlier in the parameter list than the array.

## Key idea

One double loop over `i < rows` and `j < cols` adds each element both to its row sum and to its column sum. The column sums need zeroing beforehand.

## Near solution

`for (j…) col_sum[j] = 0; for (i…) { row_sum[i] = 0; for (j…) { row_sum[i] += m[i][j]; col_sum[j] += m[i][j]; } }`
