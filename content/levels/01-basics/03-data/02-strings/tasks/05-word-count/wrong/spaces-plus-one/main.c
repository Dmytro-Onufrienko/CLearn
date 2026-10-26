#include <stdio.h>

int main(void) {
    int c;
    long spaces = 0;
    while ((c = getchar()) != EOF && c != '\n')
        if (c == ' ') spaces++;
    printf("%ld\n", spaces + 1);
    return 0;
}
