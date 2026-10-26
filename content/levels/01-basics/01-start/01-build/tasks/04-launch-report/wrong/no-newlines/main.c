#include <stdio.h>

int main(void) {
    int id, charge, alt;
    if (scanf("%d %d %d", &id, &charge, &alt) != 3) return 1;
    printf("ID %d ", id);
    printf("BATTERY %d%% ", charge);
    printf("ALT %d m\n", alt);
    return 0;
}
