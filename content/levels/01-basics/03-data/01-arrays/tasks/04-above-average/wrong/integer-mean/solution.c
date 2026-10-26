int count_above_average(const int a[], int n) {
    long long sum = 0;
    for (int i = 0; i < n; i++) sum += a[i];
    long long mean = sum / n;
    int count = 0;
    for (int i = 0; i < n; i++)
        if (a[i] > mean) count++;
    return count;
}
