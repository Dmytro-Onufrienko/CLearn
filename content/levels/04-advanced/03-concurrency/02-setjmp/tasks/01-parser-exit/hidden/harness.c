#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <clearn.h>

#include "expr.h"

int main(void) {
    int cap;
    if (scanf("%d", &cap) != 1) return 1;
    getchar();
    char *s = malloc(cap + 2);
    if (!s) return 1;
    if (!fgets(s, cap + 2, stdin)) s[0] = '\0';
    s[strcspn(s, "\n")] = '\0';
    long long v = 0;
    clearn_measure_begin();
    int rc = evaluate(s, &v);
    clearn_measure_end();
    if (rc == EXPR_OK) printf("ok %lld\n", v);
    else printf("error %d\n", rc);
    free(s);
    return 0;
}
