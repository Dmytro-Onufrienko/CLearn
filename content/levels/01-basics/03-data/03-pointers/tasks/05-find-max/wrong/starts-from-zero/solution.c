int *find_max(int *a, int n) {
    int max = 0;
    int *best = a;
    for (int i = 0; i < n; i++)
        if (a[i] > max) {
            max = a[i];
            best = &a[i];
        }
    return best;
}
