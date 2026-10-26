int count_above_average(const int a[], int n) {
    long long sum = 0;
    for (int i = 0; i < n; i++) sum += a[i];
    int count = 0;
    for (int i = 0; i < n; i++)
        if ((long long)a[i] * n > sum) count++;
    return count;
}
