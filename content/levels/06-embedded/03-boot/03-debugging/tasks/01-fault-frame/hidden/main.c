#include <stdint.h>
#include <stdio.h>

void fault_report(const uint32_t frame[8], uint32_t exc_return);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    for (int i = 0; i < q; i++) {
        uint32_t frame[8];
        unsigned long v, exc;
        for (int j = 0; j < 8; j++) {
            if (scanf("%lx", &v) != 1) return 1;
            frame[j] = (uint32_t)v;
        }
        if (scanf("%lx", &exc) != 1) return 1;
        fault_report(frame, (uint32_t)exc);
    }
    return 0;
}
