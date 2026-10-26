#include <stdio.h>
#include <clearn.h>

#include "swap.h"

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    int kept = 0;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        int x, y;
        if (scanf("%d %d", &x, &y) != 2) return 1;
        if (x > y)
            SWAP_INT(x, y);
        else
            kept++;
        int tmp = x;
        SWAP_INT(tmp, y);
        printf("%d %d %d\n", x, tmp, y);
    }
    clearn_measure_end();
    printf("kept %d\n", kept);
    return 0;
}
