#include <stdio.h>
#include <clearn.h>

int calibrate(int raw);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        int raw;
        if (scanf("%d", &raw) != 1) return 1;
        printf("%d\n", calibrate(raw));
    }
    clearn_measure_end();
    return 0;
}
