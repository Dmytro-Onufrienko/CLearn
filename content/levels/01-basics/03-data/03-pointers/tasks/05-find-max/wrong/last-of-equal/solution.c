int *find_max(int *a, int n) {
    int *best = a;
    for (int i = 1; i < n; i++)
        if (a[i] >= *best) best = &a[i];
    return best;
}
