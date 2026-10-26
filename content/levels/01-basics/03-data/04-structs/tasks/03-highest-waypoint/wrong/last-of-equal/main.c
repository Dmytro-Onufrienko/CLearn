#include <stdio.h>

struct waypoint {
    int id;
    int alt;
};

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    struct waypoint best, p;
    if (scanf("%d %d", &best.id, &best.alt) != 2) return 1;
    for (int i = 1; i < n; i++) {
        if (scanf("%d %d", &p.id, &p.alt) != 2) return 1;
        if (p.alt >= best.alt) best = p;
    }
    printf("%d %d\n", best.id, best.alt);
    return 0;
}
