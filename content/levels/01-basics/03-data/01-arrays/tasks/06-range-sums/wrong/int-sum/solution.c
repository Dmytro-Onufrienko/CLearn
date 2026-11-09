void range_sums(const int a[], int n, const int l[], const int r[], int q, long long prefix[], long long out[]) {
    int s = 0;
    prefix[0] = 0;
    for (int i = 0; i < n; i++) { s += a[i]; prefix[i + 1] = s; }
    for (int i = 0; i < q; i++) out[i] = prefix[r[i] + 1] - prefix[l[i]];
}
