#include <stdio.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 1;
    printf("%d %d\n", n / k, n - n / k);
    return 0;
}
