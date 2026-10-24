#include <stdio.h>

int capture(void (*fn)(void), const char *path);

static void noisy(void) {
    printf("secret 1\n");
    puts("secret 2");
}

int main(void) {
    printf("before\n");
    int rc = capture(noisy, "captured.txt");
    printf("after, rc %d\n", rc);
    FILE *f = fopen("captured.txt", "r");
    char line[64];
    while (f && fgets(line, sizeof line, f)) printf("file: %s", line);
    if (f) fclose(f);
    return 0;
}
