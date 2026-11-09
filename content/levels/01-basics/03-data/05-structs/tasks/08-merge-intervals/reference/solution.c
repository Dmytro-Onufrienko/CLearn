#include "intervals.h"

int merge_intervals(Interval a[], int n) {
    int k = 0;
    for (int i = 1; i < n; i++) {
        if (a[i].start <= a[k].end) {
            if (a[i].end > a[k].end) a[k].end = a[i].end;
        } else {
            a[++k] = a[i];
        }
    }
    return k + 1;
}
