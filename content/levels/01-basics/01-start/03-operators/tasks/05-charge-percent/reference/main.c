#include <stdio.h>

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 1;
    printf("%d\n", r * 100 / c);
    return 0;
}
