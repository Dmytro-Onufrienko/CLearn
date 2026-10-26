#include <string.h>

static const struct {
    const char *name;
    long since;
} FEATURES[] = {
    { "line-comments", 199901L },
    { "stdint", 199901L },
    { "designated-init", 199901L },
    { "static-assert", 201112L },
    { "generic", 201112L },
    { "alignas", 201112L },
    { "constexpr", 202311L },
    { "typeof", 202311L },
    { "binary-literals", 202311L },
    { "nullptr", 202311L },
};

int has_feature(long version, const char *feature) {
    size_t i;
    for (i = 0; i < sizeof FEATURES / sizeof FEATURES[0]; i++)
        if (strcmp(FEATURES[i].name, feature) == 0) return version >= FEATURES[i].since;
    return -1;
}
