#include <stdio.h>
#include <clearn.h>

#include "swap.h"

typedef struct {
    int x, y;
} Point;

int main(void) {
    int a, b, flag;
    double x, y;
    char s1[16], s2[16];
    if (scanf("%d %d %lf %lf %15s %15s %d", &a, &b, &x, &y, s1, s2, &flag) != 7) return 1;
    const char *p = s1, *q = s2;
    Point u = { 1, 2 }, v = { 3, 4 };
    clearn_measure_begin();
    SWAP(a, b);
    SWAP(x, y);
    SWAP(p, q);
    if (flag)
        SWAP(u, v);
    else
        puts("kept");
    clearn_measure_end();
    printf("%d %d\n%.2f %.2f\n%s %s\n%d %d %d %d\n", a, b, x, y, p, q, u.x, u.y, v.x, v.y);
    return 0;
}
