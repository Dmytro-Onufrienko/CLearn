#include <stdio.h>
#include <clearn.h>

int is_prime(int n);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        int n;
        if (scanf("%d", &n) != 1) return 1;
        printf("%d\n", is_prime(n));
    }
    clearn_measure_end();

    return 0;
}
