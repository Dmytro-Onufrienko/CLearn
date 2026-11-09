void range_sums(const int a[], int n, const int l[], const int r[], int q, long long prefix[], long long out[]) {
    prefix[0] = 0;
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + a[i];
    for (int i = 0; i < q; i++) out[i] = prefix[r[i] + 1] - prefix[l[i]];
}
