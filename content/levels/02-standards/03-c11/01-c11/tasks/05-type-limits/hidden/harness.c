#include <stdint.h>
#include <stdio.h>
#include <string.h>
#include <clearn.h>

#include "limits_of.h"

#define SHOW(e) printf("%lld %llu\n", (long long)MIN_OF(e), (unsigned long long)MAX_OF(e))

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        char name[16];
        if (scanf("%15s", name) != 1) return 1;
        int8_t i8 = 0;
        uint8_t u8 = 0;
        int16_t i16 = 0;
        uint16_t u16 = 0;
        int32_t i32 = 0;
        uint32_t u32 = 0;
        int64_t i64 = 0;
        uint64_t u64 = 0;
        if (!strcmp(name, "int8_t")) SHOW(i8);
        else if (!strcmp(name, "uint8_t")) SHOW(u8);
        else if (!strcmp(name, "int16_t")) SHOW(i16);
        else if (!strcmp(name, "uint16_t")) SHOW(u16);
        else if (!strcmp(name, "int32_t")) SHOW(i32);
        else if (!strcmp(name, "uint32_t")) SHOW(u32);
        else if (!strcmp(name, "int64_t")) SHOW(i64);
        else if (!strcmp(name, "uint64_t")) SHOW(u64);
        else if (!strcmp(name, "uint8_t+1")) SHOW(u8 + 1);
        else if (!strcmp(name, "int16_t*2")) SHOW(i16 * 2);
        else return 1;
    }
    clearn_measure_end();
    return 0;
}
