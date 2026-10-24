#include <stdint.h>
#include <stdio.h>
#include <clearn.h>

#include "reg.h"

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        char op;
        if (scanf(" %c", &op) != 1) return 1;
        if (op == 'R') {
            unsigned raw;
            if (scanf("%x", &raw) != 1) return 1;
            ControlReg r = { .raw = raw };
            printf("enable=%u mode=%u prescaler=%u\n", (unsigned)r.enable, (unsigned)r.mode, (unsigned)r.prescaler);
        } else {
            unsigned e, m, p;
            if (scanf("%u %u %u", &e, &m, &p) != 3) return 1;
            ControlReg r = { .raw = 0 };
            r.enable = e;
            r.mode = m;
            r.prescaler = p;
            printf("%08x\n", (unsigned)r.raw);
        }
    }
    clearn_measure_end();
    return 0;
}
