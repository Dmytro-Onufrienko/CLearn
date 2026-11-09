long long best_segment(const int a[], int n) {
    long long cur = 0, best = 0;
    for (int i = 0; i < n; i++) {
        cur += a[i];
        if (cur < 0) cur = 0;
        if (cur > best) best = cur;
    }
    return best;
}
