void merge(const int a[], int n, const int b[], int m, int out[]) {
    int i = 0, j = 0, k = 0;
    while (i < n && j < m) out[k++] = a[i] <= b[j] ? a[i++] : b[j++];
    while (k < n + m) out[k++] = 0;
}
