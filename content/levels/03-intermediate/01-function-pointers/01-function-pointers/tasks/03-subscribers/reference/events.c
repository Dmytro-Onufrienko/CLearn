#include "events.h"

static Handler subs[MAX_SUBSCRIBERS];
static int count;

static int find(Handler h) {
    for (int i = 0; i < count; i++)
        if (subs[i] == h) return i;
    return -1;
}

int subscribe(Handler h) {
    if (count == MAX_SUBSCRIBERS || find(h) >= 0) return -1;
    subs[count++] = h;
    return 0;
}

int unsubscribe(Handler h) {
    int i = find(h);
    if (i < 0) return -1;
    for (int j = i; j + 1 < count; j++) subs[j] = subs[j + 1];
    count--;
    return 0;
}

void publish(int event) {
    for (int i = 0; i < count; i++) subs[i](event);
}
