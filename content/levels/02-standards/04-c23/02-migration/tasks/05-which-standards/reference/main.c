#include <stdio.h>
#include <string.h>

/* Bits of standards: c89 c99 c11 c17 c23. */
enum { S89 = 1, S99 = 2, S11 = 4, S17 = 8, S23 = 16, ALL = 31 };

static const struct {
    const char *name;
    unsigned ok;
} FEATURES[] = {
    { "line-comments", S99 | S11 | S17 | S23 },
    { "mixed-declarations", S99 | S11 | S17 | S23 },
    { "long-long", S99 | S11 | S17 | S23 },
    { "implicit-int", S89 },
    { "implicit-function", S89 },
    { "kr-definition", S89 | S99 | S11 | S17 },
    { "empty-parens-call", S89 | S99 | S11 | S17 },
    { "bool-identifier", S89 | S99 | S11 | S17 },
    { "gets", S89 | S99 },
    { "static-assert", S11 | S17 | S23 },
    { "generic", S11 | S17 | S23 },
    { "constexpr", S23 },
    { "typeof", S23 },
    { "nullptr", S23 },
    { "binary-literals", S23 },
    { "empty-initializer", S23 },
};

static const char *const NAMES[] = { "c89", "c99", "c11", "c17", "c23" };

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    for (int p = 0; p < n; p++) {
        int k;
        unsigned ok = ALL;
        if (scanf("%d", &k) != 1) return 1;
        for (int i = 0; i < k; i++) {
            char name[32];
            if (scanf("%31s", name) != 1) return 1;
            for (size_t f = 0; f < sizeof FEATURES / sizeof FEATURES[0]; f++)
                if (strcmp(FEATURES[f].name, name) == 0) ok &= FEATURES[f].ok;
        }
        char line[32];
        int len = 0;
        for (int s = 0; s < 5; s++)
            if (ok >> s & 1u) len += sprintf(line + len, len ? " %s" : "%s", NAMES[s]);
        if (!ok) len = sprintf(line, "none");
        printf("%.*s\n", len, line);
    }
    return 0;
}
