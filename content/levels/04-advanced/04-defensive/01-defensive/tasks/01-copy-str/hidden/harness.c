#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <clearn.h>

size_t copy_str(char *dst, size_t size, const char *src);

int main(void) {
    size_t size;
    int cap;
    if (scanf("%zu %d", &size, &cap) != 2) return 1;
    getchar();
    char *s = malloc(cap + 2);
    char *dst = malloc(size + 4);
    if (!s || !dst) return 1;
    if (!fgets(s, cap + 2, stdin)) s[0] = '\0';
    s[strcspn(s, "\n")] = '\0';
    memset(dst, '#', size + 4);
    clearn_measure_begin();
    size_t len = copy_str(dst, size, s);
    clearn_measure_end();
    printf("len %zu\n", len);
    if (size == 0) puts("no buffer");
    else if (!memchr(dst, '\0', size)) puts("not terminated");
    else printf(strlen(dst) > 40 ? "\"%.40s...\"\n" : "\"%s\"\n", dst);
    puts(memcmp(dst + size, "####", 4) == 0 ? "guard ok" : "guard broken");
    free(s);
    free(dst);
    return 0;
}
