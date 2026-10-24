#include <stdio.h>
#include <clearn.h>

#include "errors.h"

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    printf("%d codes\n", ERR_COUNT);
    for (int i = 0; i < q; i++) {
        int code;
        if (scanf("%d", &code) != 1) return 1;
        printf("%d %s: %s\n", code, error_name(code), error_text(code));
    }
    clearn_measure_end();
    return 0;
}
