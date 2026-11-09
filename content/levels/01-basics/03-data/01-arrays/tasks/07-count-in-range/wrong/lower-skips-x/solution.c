static int lower_bound(const int a[], int n, int v) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < v) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int count_in_range(const int a[], int n, int x, int y) {
    return lower_bound(a, n, y + 1) - lower_bound(a, n, x + 1);
}
