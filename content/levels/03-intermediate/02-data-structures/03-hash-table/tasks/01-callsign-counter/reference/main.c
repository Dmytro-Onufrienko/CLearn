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
    int *table = malloc(slots * sizeof *table);
    Entry *entries = malloc(n * sizeof *entries);
    if (!table || !entries) return 1;
    for (size_t i = 0; i < slots; i++) table[i] = -1;
    int used = 0;
    char word[16];
    for (int k = 0; k < n; k++) {
        if (scanf("%15s", word) != 1) return 1;
        size_t i = hash(word) & (slots - 1);
        while (table[i] >= 0 && strcmp(entries[table[i]].name, word) != 0) i = (i + 1) & (slots - 1);
        if (table[i] < 0) {
            table[i] = used;
            strcpy(entries[used].name, word);
            entries[used++].count = 0;
        }
        entries[table[i]].count++;
    }
    for (int i = 0; i < used; i++) printf("%s %d\n", entries[i].name, entries[i].count);
    free(table);
    free(entries);
    return 0;
}
