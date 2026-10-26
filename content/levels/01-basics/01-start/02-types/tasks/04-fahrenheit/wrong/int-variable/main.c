#include <stdio.h>

int main(void) {
    int c;
    if (scanf("%d", &c) != 1) return 1;
    printf("%.1f\n", c * 9.0 / 5 + 32);
    return 0;
}
