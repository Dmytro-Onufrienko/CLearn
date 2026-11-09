#include <math.h>
#include <stdio.h>

struct point { int x, y; };

int main(void) {
    int n;
    struct point first, prev, cur;
    if (scanf("%d %d %d", &n, &first.x, &first.y) != 3) return 1;
    prev = first;
    double total = 0;
    for (int i = 1; i < n; i++) {
        if (scanf("%d %d", &cur.x, &cur.y) != 2) return 1;
        double dx = cur.x - prev.x, dy = cur.y - prev.y;
        total += sqrt(dx * dx + dy * dy);
        prev = cur;
    }
    double dx = first.x - prev.x, dy = first.y - prev.y;
    total += sqrt(dx * dx + dy * dy);
    printf("%.2f\n", total);
    return 0;
}
