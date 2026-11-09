#include <stdio.h>
#include <string.h>
#include <clearn.h>

int parse_int16(const char s[], int fallback);

static char line[256];

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    fgets(line, sizeof line, stdin);   /* rest of the first line */
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        if (!fgets(line, sizeof line, stdin)) return 1;
        line[strcspn(line, "\n")] = '\0';
        int v = parse_int16(line, -100000);
        if (v == -100000) puts("invalid");
        else printf("%d\n", v);
    }
    clearn_measure_end();
    return 0;
}
