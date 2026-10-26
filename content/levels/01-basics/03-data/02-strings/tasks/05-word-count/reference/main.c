#include <stdio.h>

int main(void) {
    int c, in_word = 0;
    long words = 0;
    while ((c = getchar()) != EOF && c != '\n') {
        if (c == ' ') {
            in_word = 0;
        } else if (!in_word) {
            in_word = 1;
            words++;
        }
    }
    printf("%ld\n", words);
    return 0;
}
