#include <stdio.h>

int run_all(int n, const int codes[]);

int main(void) {
    int n, codes[16];
    if (scanf("%d", &n) != 1 || n < 0 || n > 16) return 1;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &codes[i]) != 1) return 1;
    fflush(stdout);
    int failed = run_all(n, codes);
    printf("failed %d\n", failed);
    return 0;
}
