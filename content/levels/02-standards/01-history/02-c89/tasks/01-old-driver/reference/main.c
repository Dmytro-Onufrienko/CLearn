#include <stdio.h>

long read_sum(int n);
double average(long sum, int n);

int main(void) {
    int n;
    long sum;
    if (scanf("%d", &n) != 1) return 1;
    sum = read_sum(n);
    printf("%.2f\n", average(sum, n));
    return 0;
}

long read_sum(int n) {
    long sum = 0;
    int i, x;
    for (i = 0; i < n; i++)
        if (scanf("%d", &x) == 1) sum += x;
    return sum;
}

double average(long sum, int n) {
    return (double)sum / n;
}
