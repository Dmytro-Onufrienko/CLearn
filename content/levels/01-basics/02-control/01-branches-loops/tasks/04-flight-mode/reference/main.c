#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    for (int i = 0; i < q; i++) {
        int code;
        if (scanf("%d", &code) != 1) return 1;
        const char *name;
        switch (code) {
        case 0: name = "IDLE"; break;
        case 1: name = "TAKEOFF"; break;
        case 2: name = "HOVER"; break;
        case 3: name = "LAND"; break;
        default: name = "UNKNOWN";
        }
        printf("%d %s\n", code, name);
    }
    return 0;
}
