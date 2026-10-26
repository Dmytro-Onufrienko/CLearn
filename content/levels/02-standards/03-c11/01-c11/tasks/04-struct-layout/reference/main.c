#include <stdio.h>
#include <string.h>

static size_t size_of(const char *type) {
    static const struct {
        const char *name;
        size_t size;
    } TYPES[] = {
        { "char", 1 }, { "int8_t", 1 }, { "uint8_t", 1 }, { "int16_t", 2 }, { "uint16_t", 2 },
        { "int32_t", 4 }, { "uint32_t", 4 }, { "float", 4 }, { "int64_t", 8 }, { "uint64_t", 8 }, { "double", 8 },
    };
    for (size_t i = 0; i < sizeof TYPES / sizeof TYPES[0]; i++)
        if (strcmp(TYPES[i].name, type) == 0) return TYPES[i].size;
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    size_t offset = 0, align = 1, padding = 0;
    for (int i = 0; i < n; i++) {
        char type[16];
        if (scanf("%15s", type) != 1) return 1;
        size_t size = size_of(type);
        if (size == 0) return 1;
        size_t at = (offset + size - 1) / size * size;
        padding += at - offset;
        printf("%s %zu\n", type, at);
        offset = at + size;
        if (size > align) align = size;
    }
    size_t total = (offset + align - 1) / align * align;
    padding += total - offset;
    printf("size %zu align %zu padding %zu\n", total, align, padding);
    return 0;
}
