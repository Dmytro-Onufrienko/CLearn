#include <stdint.h>
#include <stdlib.h>

size_t longest_stable(const int32_t *a, size_t n, int32_t d) {
    if (n == 0) return 0;
    size_t *mx = malloc(n * sizeof *mx), *mn = malloc(n * sizeof *mn);
    if (!mx || !mn) {
        free(mx);
        free(mn);
        return 0;
    }
    size_t mx_head = 0, mx_tail = 0, mn_head = 0, mn_tail = 0, left = 0, best = 0;
    for (size_t right = 0; right < n; right++) {
        while (mx_tail > mx_head && a[mx[mx_tail - 1]] <= a[right]) mx_tail--;
        mx[mx_tail++] = right;
        while (mn_tail > mn_head && a[mn[mn_tail - 1]] >= a[right]) mn_tail--;
        mn[mn_tail++] = right;
        while ((int64_t)a[mx[mx_head]] - a[mn[mn_head]] > d) {
            left++;
            if (mx[mx_head] < left) mx_head++;
            if (mn[mn_head] < left) mn_head++;
        }
        if (right - left + 1 > best) best = right - left + 1;
    }
    free(mx);
    free(mn);
    return best;
}
