#include <stdio.h>

int main(void) {
    int c, prev = ' ';
    long words = 0;
    while ((c = getchar()) != EOF && c != '\n') {
        if (c == ' ' && prev != ' ') words++;
        prev = c;
    }
    printf("%ld\n", words);
    return 0;
}
