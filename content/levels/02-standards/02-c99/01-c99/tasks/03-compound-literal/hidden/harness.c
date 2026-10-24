#include <stdio.h>
#include <clearn.h>

#include "packet.h"

void send(const Packet *p) {
    printf("type=%u id=%u len=%u", p->type, p->id, p->len);
    for (unsigned i = 0; i < p->len && i < sizeof p->data; i++) printf(" %u", p->data[i]);
    printf("\n");
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        char kind;
        unsigned id, value = 0;
        if (scanf(" %c %u", &kind, &id) != 2) return 1;
        if (kind == 'R' && scanf("%u", &value) != 1) return 1;
        if (kind == 'H') send_heartbeat((uint8_t)id);
        else send_reading((uint8_t)id, (uint8_t)value);
    }
    clearn_measure_end();
    return 0;
}
