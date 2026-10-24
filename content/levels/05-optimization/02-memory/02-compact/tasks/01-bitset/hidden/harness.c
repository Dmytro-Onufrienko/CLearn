#include <stdio.h>
#include <stdlib.h>
#include <clearn.h>

#include "bitset.h"

static size_t *read_list(size_t *count) {
    if (scanf("%zu", count) != 1) exit(1);
    size_t *list = malloc((*count ? *count : 1) * sizeof *list);
    if (!list) exit(1);
    for (size_t i = 0; i < *count; i++)
        if (scanf("%zu", &list[i]) != 1) exit(1);
    return list;
}

int main(void) {
    size_t bits, nset, ntest;
    if (scanf("%zu", &bits) != 1) return 1;
    size_t *set = read_list(&nset), *test = read_list(&ntest);
    unsigned char *answers = malloc(ntest ? ntest : 1);
    if (!answers) return 1;
    Bitset b;
    clearn_measure_begin();
    if (!bs_init(&b, bits)) return 1;
    for (size_t i = 0; i < nset; i++) bs_set(&b, set[i]);
    for (size_t i = 0; i < ntest; i++) answers[i] = bs_test(&b, test[i]);
    size_t count = bs_count(&b);
    clearn_measure_end();
    printf("count %zu\n", count);
    for (size_t i = 0; i < ntest && i < 16; i++) putchar('0' + answers[i]);
    putchar('\n');
    bs_free(&b);
    free(set);
    free(test);
    free(answers);
    return 0;
}
