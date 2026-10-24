#include <stdio.h>

#include "sync.h"

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    Semaphore s;
    Mutex m;
    sem_init(&s, 0, 2);
    mutex_init(&m);
    for (int i = 0; i < q; i++) {
        char op;
        int task = 0;
        if (scanf(" %c", &op) != 1) return 1;
        if ((op == 'L' || op == 'U') && scanf("%d", &task) != 1) return 1;
        int ok = op == 'G' ? sem_give_from_isr(&s) : op == 'T' ? sem_try_take(&s) : op == 'L' ? mutex_lock(&m, task) : mutex_unlock(&m, task);
        printf("%c%s %s (count %lu, owner %d)\n", op, op == 'L' || op == 'U' ? (task ? " B" : " A") : "", ok ? "ok" : "no", (unsigned long)s.count, m.owner);
    }
    return 0;
}
