long long best_window(const int *a, int n, int k) {
    long long sum = 0, best = 0;
    for (int i = 0; i < n; i++) {
        sum += a[i];
        if (i >= k) sum -= a[i - k];
        if (i >= k - 1 && sum > best) best = sum;
    }
    return best;
}
