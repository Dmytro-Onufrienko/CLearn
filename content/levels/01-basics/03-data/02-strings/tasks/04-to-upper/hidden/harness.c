#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <clearn.h>

void to_upper(char *s);

int main(void) {
    int cap;
    if (scanf("%d", &cap) != 1) return 1;
    getchar();
    char *s = malloc(cap + 2);
    if (!s) return 1;
    if (!fgets(s, cap + 2, stdin)) s[0] = '\0';
    s[strcspn(s, "\n")] = '\0';
    clearn_measure_begin();
    to_upper(s);
    clearn_measure_end();
    printf("%s\n", s);
    free(s);
    return 0;
}
