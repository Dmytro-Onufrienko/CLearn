void row_col_sums(int rows, int cols, const int m[rows][cols], long row_sum[rows], long col_sum[cols]) {
    (void)m;
    for (int i = 0; i < rows; i++) row_sum[i] = 0;
    for (int j = 0; j < cols; j++) col_sum[j] = 0;
}
