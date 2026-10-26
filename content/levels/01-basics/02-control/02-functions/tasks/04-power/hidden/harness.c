#include <stdio.h>
#include <clearn.h>

long long power(int base, int exp);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        int base, exp;
        if (scanf("%d %d", &base, &exp) != 2) return 1;
        printf("%lld\n", power(base, exp));
    }
    clearn_measure_end();
    return 0;
}
