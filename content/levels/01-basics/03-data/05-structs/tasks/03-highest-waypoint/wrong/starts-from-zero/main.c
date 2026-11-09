#include <stdio.h>

struct waypoint {
    int id;
    int alt;
};

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    struct waypoint best = { 0, 0 }, p;
    for (int i = 0; i < n; i++) {
        if (scanf("%d %d", &p.id, &p.alt) != 2) return 1;
        if (p.alt > best.alt) best = p;
    }
    printf("%d %d\n", best.id, best.alt);
    return 0;
}
