#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <clearn.h>

#include "parse.h"

int main(void) {
    int cap;
    if (scanf("%d", &cap) != 1) return 1;
    getchar();
    char *s = malloc(cap + 2);
    if (!s) return 1;
    if (!fgets(s, cap + 2, stdin)) s[0] = '\0';
    s[strcspn(s, "\n")] = '\0';
    int32_t v = 0;
    clearn_measure_begin();
    int rc = parse_int32(s, &v);
    clearn_measure_end();
    if (rc == PARSE_OK) printf("%d %ld\n", rc, (long)v);
    else printf("%d\n", rc);
    free(s);
    return 0;
}
