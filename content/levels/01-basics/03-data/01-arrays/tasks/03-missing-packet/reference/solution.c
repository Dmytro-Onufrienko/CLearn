int missing(const int *a, int n) {
    long long sum = 0;
    for (int i = 0; i < n - 1; i++) sum += a[i];
    return (int)((long long)n * (n + 1) / 2 - sum);
}
