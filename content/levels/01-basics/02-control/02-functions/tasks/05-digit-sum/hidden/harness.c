#include <stdio.h>
#include <clearn.h>

int digit_sum(int x);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        int x;
        if (scanf("%d", &x) != 1) return 1;
        printf("%d\n", digit_sum(x));
    }
    clearn_measure_end();
    return 0;
}
