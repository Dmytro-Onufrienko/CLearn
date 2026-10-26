#include <string.h>

static const struct {
    const char *name;
    long version;
} NAMES[] = {
    { "89", 0L }, { "90", 0L }, { "99", 199901L }, { "9x", 199901L },
    { "11", 201112L }, { "1x", 201112L }, { "17", 201710L }, { "18", 201710L },
    { "23", 202311L }, { "2x", 202311L },
};

static const struct {
    const char *name;
    long version;
} ISO[] = {
    { "1990", 0L }, { "199409", 199409L }, { "1999", 199901L }, { "2011", 201112L },
    { "2017", 201710L }, { "2018", 201710L }, { "2024", 202311L },
};

long std_version(const char *flag, int *gnu) {
    const char *name;
    size_t i;
    *gnu = 0;
    if (strncmp(flag, "-std=", 5) != 0) return -1;
    name = flag + 5;
    if (strncmp(name, "iso9899:", 8) == 0) {
        for (i = 0; i < sizeof ISO / sizeof ISO[0]; i++)
            if (strcmp(name + 8, ISO[i].name) == 0) return ISO[i].version;
        return -1;
    }
    if (strncmp(name, "gnu", 3) == 0) {
        *gnu = 1;
        name += 3;
    } else if (name[0] == 'c') {
        name += 1;
    } else {
        return -1;
    }
    for (i = 0; i < sizeof NAMES / sizeof NAMES[0]; i++)
        if (strcmp(name, NAMES[i].name) == 0) return NAMES[i].version;
    return -1;
}
