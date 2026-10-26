#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int rows, cols;
    if (scanf("%d %d", &rows, &cols) != 2 || rows < 2 || cols < 2) return 1;
    /* int (*h)[cols] = malloc(...); read, print the 2x2 block means rounded down, free */
    return 0;
}
