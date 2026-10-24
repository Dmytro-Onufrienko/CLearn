#include <stdlib.h>

#include "bitset.h"

bool bs_init(Bitset *b, size_t bits) {
    b->bits = bits;
    b->words = calloc((bits + 31) / 32 + 1, sizeof *b->words);
    return b->words != NULL;
}

void bs_set(Bitset *b, size_t i) {
    b->words[i / 32] |= 1u << (i % 32);
}

bool bs_test(const Bitset *b, size_t i) {
    return b->words[i / 32] >> (i % 32) & 1u;
}

size_t bs_count(const Bitset *b) {
    size_t count = 0;
    for (size_t k = 0; k < (b->bits + 31) / 32; k++)
        for (uint32_t w = b->words[k]; w; w &= w - 1) count++;
    return count;
}

void bs_free(Bitset *b) {
    free(b->words);
    b->words = NULL;
}
