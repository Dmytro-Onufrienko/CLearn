#include <stdio.h>
#include <clearn.h>

#include "clamp.h"

#define TYPE_NAME(e) _Generic((e), int: "int", unsigned: "unsigned", long long: "long long", double: "double", default: "other")

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        char kind;
        if (scanf(" %c", &kind) != 1) return 1;
        int k = 0;
        if (kind == 'i') {
            int v[3], lo, hi;
            if (scanf("%d %d %d", &v[0], &lo, &hi) != 3) return 1;
            v[1] = v[2] = v[0];
            int r = CLAMP(v[k++], lo, hi);
            printf("%s %d evals=%d\n", TYPE_NAME(CLAMP(v[0], lo, hi)), r, k);
        } else if (kind == 'u') {
            unsigned v[3], lo, hi;
            if (scanf("%u %u %u", &v[0], &lo, &hi) != 3) return 1;
            v[1] = v[2] = v[0];
            unsigned r = CLAMP(v[k++], lo, hi);
            printf("%s %u evals=%d\n", TYPE_NAME(CLAMP(v[0], lo, hi)), r, k);
        } else if (kind == 'l') {
            long long v[3], lo, hi;
            if (scanf("%lld %lld %lld", &v[0], &lo, &hi) != 3) return 1;
            v[1] = v[2] = v[0];
            long long r = CLAMP(v[k++], lo, hi);
            printf("%s %lld evals=%d\n", TYPE_NAME(CLAMP(v[0], lo, hi)), r, k);
        } else {
            double v[3], lo, hi;
            if (scanf("%lf %lf %lf", &v[0], &lo, &hi) != 3) return 1;
            v[1] = v[2] = v[0];
            double r = CLAMP(v[k++], lo, hi);
            printf("%s %.3f evals=%d\n", TYPE_NAME(CLAMP(v[0], lo, hi)), r, k);
        }
    }
    clearn_measure_end();
    return 0;
}
