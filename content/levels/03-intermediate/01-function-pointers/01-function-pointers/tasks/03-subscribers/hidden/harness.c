#include <stdio.h>
#include <string.h>
#include <clearn.h>

#include "events.h"

static void h_log(int e) { printf("log %d\n", e); }
static void h_led(int e) { printf("led %d\n", e); }
static void h_beep(int e) { printf("beep %d\n", e); }

static Handler by_name(const char *name) {
    if (strcmp(name, "log") == 0) return h_log;
    if (strcmp(name, "led") == 0) return h_led;
    return h_beep;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        char op, name[8];
        int e;
        if (scanf(" %c", &op) != 1) return 1;
        if (op == 'P') {
            if (scanf("%d", &e) != 1) return 1;
            publish(e);
        } else {
            if (scanf("%7s", name) != 1) return 1;
            int rc = op == 'S' ? subscribe(by_name(name)) : unsubscribe(by_name(name));
            printf("%c %s %d\n", op, name, rc);
        }
    }
    clearn_measure_end();
    return 0;
}
