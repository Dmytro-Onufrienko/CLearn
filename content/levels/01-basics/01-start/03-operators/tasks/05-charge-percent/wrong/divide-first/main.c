#include <stdio.h>

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 1;
    printf("%d\n", r / c * 100);
    return 0;
}
