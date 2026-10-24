#include <stdio.h>
#include <stdlib.h>

int lm75_read_centi(void);

int main(void) {
    int c = lm75_read_centi();
    printf("%s%d.%02d C\n", c < 0 ? "-" : "", abs(c) / 100, abs(c) % 100);
    return 0;
}
