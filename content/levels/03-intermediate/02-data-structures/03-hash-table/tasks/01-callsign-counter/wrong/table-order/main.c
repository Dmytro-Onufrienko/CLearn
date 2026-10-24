#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char name[16];
    int count;
} Entry;

static uint32_t hash(const char *s) {
    uint32_t h = 2166136261u;
    for (; *s; s++) h = (h ^ (unsigned char)*s) * 16777619u;
    return h;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 1) return 1;
    size_t slots = 1;
    while (slots < 2 * (size_t)n) slots *= 2;
    Entry *table = calloc(slots, sizeof *table);
    if (!table) return 1;
    char word[16];
    for (int k = 0; k < n; k++) {
        if (scanf("%15s", word) != 1) return 1;
        size_t i = hash(word) & (slots - 1);
        while (table[i].count && strcmp(table[i].name, word) != 0) i = (i + 1) & (slots - 1);
        strcpy(table[i].name, word);
        table[i].count++;
    }
    for (size_t i = 0; i < slots; i++)
        if (table[i].count) printf("%s %d\n", table[i].name, table[i].count);
    free(table);
    return 0;
}
