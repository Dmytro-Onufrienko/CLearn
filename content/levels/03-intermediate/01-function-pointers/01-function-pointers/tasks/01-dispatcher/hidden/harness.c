#include <stdio.h>
#include <clearn.h>

#include "commands.h"

int cmd_status(int arg) { (void)arg; puts("status"); return 0; }
int cmd_arm(int arg) { (void)arg; puts("arm"); return 1; }
int cmd_disarm(int arg) { (void)arg; puts("disarm"); return 2; }
int cmd_throttle(int arg) { printf("throttle %d\n", arg); return arg; }

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        unsigned code;
        int arg;
        if (scanf("%u %d", &code, &arg) != 2) return 1;
        printf("-> %d\n", dispatch(code, arg));
    }
    clearn_measure_end();
    return 0;
}
