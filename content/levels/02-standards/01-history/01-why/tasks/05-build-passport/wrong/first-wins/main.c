#include <stdio.h>
#include <string.h>

static long version_of(const char *name) {
    static const char *const NAMES[] = { "89", "90", "99", "11", "17", "18", "23" };
    static const long VERSIONS[] = { 0L, 0L, 199901L, 201112L, 201710L, 201710L, 202311L };
    size_t i;
    if (strncmp(name, "gnu", 3) == 0) name += 3;
    else if (name[0] == 'c') name += 1;
    else return -1;
    for (i = 0; i < sizeof NAMES / sizeof NAMES[0]; i++)
        if (strcmp(name, NAMES[i]) == 0) return VERSIONS[i];
    return -1;
}

static const char *standard_name(long v) {
    switch (v) {
    case 0: return "C89";
    case 199901L: return "C99";
    case 201112L: return "C11";
    case 201710L: return "C17";
    default: return "C23";
    }
}

int main(void) {
    int n, b;
    if (scanf("%d", &n) != 1) return 1;
    for (b = 0; b < n; b++) {
        int k, t, pedantic = 0;
        char std[64] = "gnu17";
        int set = 0;
        if (scanf("%d", &k) != 1) return 1;
        for (t = 0; t < k; t++) {
            char tok[64];
            if (scanf("%63s", tok) != 1) return 1;
            if (strncmp(tok, "-std=", 5) == 0) { if (!set) strcpy(std, tok + 5); set = 1; }
            else if (strcmp(tok, "-ansi") == 0) { if (!set) strcpy(std, "c89"); set = 1; }
            else if (strcmp(tok, "-pedantic") == 0 || strcmp(tok, "-Wpedantic") == 0) pedantic = 1;
        }
        {
            long v = version_of(std);
            if (v < 0) printf("error: unknown standard %s\n", std);
            else printf("%s %s pedantic=%s\n", standard_name(v), strncmp(std, "gnu", 3) == 0 ? "gnu" : "iso", pedantic ? "yes" : "no");
        }
    }
    return 0;
}
