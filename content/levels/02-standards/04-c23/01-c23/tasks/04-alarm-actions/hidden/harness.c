#include <stdio.h>
#include <clearn.h>

void alarm_actions(int level);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        int level;
        if (scanf("%d", &level) != 1) return 1;
        alarm_actions(level);
    }
    clearn_measure_end();
    return 0;
}
