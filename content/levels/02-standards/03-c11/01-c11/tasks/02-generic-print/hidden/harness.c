#include <stdio.h>
#include <clearn.h>

#include "print.h"

int main(void) {
    int i, b;
    unsigned u;
    long long ll;
    double d;
    char s[32];
    if (scanf("%d %u %lld %lf %31s %d", &i, &u, &ll, &d, s, &b) != 6) return 1;
    const char *text = s;
    bool flag = b;
    clearn_measure_begin();
    PRINT(i);
    PRINT(u);
    PRINT(ll);
    PRINT(d);
    PRINT(text);
    PRINT(s);
    PRINT(flag);
    clearn_measure_end();
    return 0;
}
