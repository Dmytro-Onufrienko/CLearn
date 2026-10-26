#include <stdio.h>

int main(void) {
    int f, c;
    if (scanf("%d %d", &f, &c) != 2) return 1;
    printf("FRAME %04d CH %02d\n", f, c);
    return 0;
}
