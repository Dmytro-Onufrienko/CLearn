#include <stdint.h>
#include <stdio.h>

#include "mav.h"

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    for (int i = 0; i < q; i++) {
        unsigned seq, sys, comp, type, ap, base, status;
        unsigned long mode;
        if (scanf("%u %u %u %lu %u %u %u %u", &seq, &sys, &comp, &mode, &type, &ap, &base, &status) != 8) return 1;
        Heartbeat hb = { (uint32_t)mode, (uint8_t)type, (uint8_t)ap, (uint8_t)base, (uint8_t)status };
        uint8_t out[17];
        size_t n = pack_heartbeat(out, &hb, (uint8_t)seq, (uint8_t)sys, (uint8_t)comp);
        for (size_t k = 0; k < n; k++) printf(k + 1 < n ? "%02x " : "%02x\n", out[k]);
    }
    return 0;
}
