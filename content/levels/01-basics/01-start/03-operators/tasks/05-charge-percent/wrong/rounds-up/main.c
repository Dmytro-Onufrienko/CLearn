#include <stdio.h>

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 1;
    printf("%.0f\n", r * 100.0 / c);
    return 0;
}
