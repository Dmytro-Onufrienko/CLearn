#include <stdio.h>

void alarm_actions(int level) {
    if (level <= 0) {
        printf("%s\n", "none");
        return;
    }
    switch (level) {
    default:
        printf("land ");
        break;
    case 2:
        printf("beep ");
        break;
    case 1:
        printf("log\n");
    }
}
