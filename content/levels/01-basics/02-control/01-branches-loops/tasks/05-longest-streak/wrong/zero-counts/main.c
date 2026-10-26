#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    int cur = 0, best = 0;
    for (int i = 0; i < n; i++) {
        int x;
        if (scanf("%d", &x) != 1) return 1;
        if (x >= 0) cur++;
        else cur = 0;
        if (cur > best) best = cur;
    }
    printf("%d\n", best);
    return 0;
}
