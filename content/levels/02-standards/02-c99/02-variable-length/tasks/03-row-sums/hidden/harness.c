#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

void row_col_sums(int rows, int cols, const int m[rows][cols], long row_sum[rows], long col_sum[cols]);

int main(void) {
    int rows, cols;
    if (scanf("%d %d", &rows, &cols) != 2 || rows < 1 || cols < 1) return 1;
    int (*m)[cols] = malloc((size_t)rows * sizeof *m);
    long *rs = malloc((size_t)rows * sizeof *rs);
    long *cs = malloc((size_t)cols * sizeof *cs);
    if (!m || !rs || !cs) return 1;
    for (int i = 0; i < rows; i++) rs[i] = 12345;   /* garbage the function must overwrite */
    for (int j = 0; j < cols; j++) cs[j] = 12345;
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++)
            if (scanf("%d", &m[i][j]) != 1) return 1;
    clearn_measure_begin();
    row_col_sums(rows, cols, (const int (*)[cols])m, rs, cs);
    clearn_measure_end();
    for (int i = 0; i < rows; i++) printf(i ? " %ld" : "%ld", rs[i]);
    printf("\n");
    for (int j = 0; j < cols; j++) printf(j ? " %ld" : "%ld", cs[j]);
    printf("\n");
    free(m);
    free(rs);
    free(cs);
    return 0;
}
