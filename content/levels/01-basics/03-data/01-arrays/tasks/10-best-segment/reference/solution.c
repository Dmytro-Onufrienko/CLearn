long long best_segment(const int a[], int n) {
    long long cur = a[0], best = a[0];
    for (int i = 1; i < n; i++) {
        cur = cur > 0 ? cur + a[i] : a[i];
        if (cur > best) best = cur;
    }
    return best;
}
