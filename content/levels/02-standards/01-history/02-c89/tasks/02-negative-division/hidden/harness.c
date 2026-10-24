#include <stdio.h>
#include <clearn.h>

int floor_div(int a, int b);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        int a, b;
        if (scanf("%d %d", &a, &b) != 2) return 1;
        printf("%d\n", floor_div(a, b));
    }
    clearn_measure_end();

    return 0;
}
