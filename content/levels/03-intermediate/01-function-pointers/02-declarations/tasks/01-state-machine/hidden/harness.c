#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <clearn.h>

#include "fsm.h"

int main(void) {
    int cap;
    if (scanf("%d", &cap) != 1) return 1;
    getchar();
    char *events = malloc(cap + 2);
    if (!events) return 1;
    if (!fgets(events, cap + 2, stdin)) events[0] = '\0';
    events[strcspn(events, "\n")] = '\0';
    State s = start();
    long changes = 0;
    clearn_measure_begin();
    for (const char *e = events; *e; e++) {
        State next = s.on_event(*e);
        if (next.on_event != s.on_event) changes++;
        s = next;
    }
    clearn_measure_end();
    printf("%s %ld\n", s.name, changes);
    free(events);
    return 0;
}
