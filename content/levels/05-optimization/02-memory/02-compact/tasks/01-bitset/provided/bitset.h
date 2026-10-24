#ifndef BITSET_H
#define BITSET_H

#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

typedef struct {
    uint32_t *words;
    size_t bits;
} Bitset;

bool bs_init(Bitset *b, size_t bits);   /* all clear; false when out of memory */
void bs_set(Bitset *b, size_t i);
bool bs_test(const Bitset *b, size_t i);
size_t bs_count(const Bitset *b);       /* the number of set bits */
void bs_free(Bitset *b);

#endif
