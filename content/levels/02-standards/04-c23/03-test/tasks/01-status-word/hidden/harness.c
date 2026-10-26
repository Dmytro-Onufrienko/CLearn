#include <stdio.h>
#include <string.h>
#include <clearn.h>

#include "status.h"

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        char text[16];
        unsigned word;
        if (scanf("%15s %x", text, &word) != 2) return 1;
        if (strcmp(text, "null") == 0) {
            printf("null %d\n", (int)decode_status((uint16_t)word, nullptr));
            continue;
        }
        Status s = { .armed = true, .failsafe = true, .mode = 99, .battery = 999 };
        if (decode_status((uint16_t)word, &s))
            printf("armed=%d failsafe=%d mode=%u battery=%u\n", (int)s.armed, (int)s.failsafe, s.mode, s.battery);
        else
            printf("invalid, kept mode=%u battery=%u\n", s.mode, s.battery);
    }
    clearn_measure_end();
    return 0;
}
