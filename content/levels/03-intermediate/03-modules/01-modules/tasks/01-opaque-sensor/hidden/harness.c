#include <stdio.h>
#include <string.h>
#include <clearn.h>

#include "sensor.h"

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    Sensor *s = NULL;
    char word[32];
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        char op;
        int a, b;
        if (scanf(" %c", &op) != 1) return 1;
        if (op == 'C') {
            if (scanf("%31s %d %d", word, &a, &b) != 3) return 1;
            sensor_destroy(s);
            s = sensor_create(word, a, b);
            memset(word, 'X', sizeof word - 1);   /* the caller's buffer is reused */
            puts(s ? "created" : "invalid");
        } else if (op == 'U') {
            if (scanf("%d", &a) != 1) return 1;
            puts(sensor_update(s, a) ? "ok" : "rejected");
        } else if (op == 'S') {
            printf("%s %d %u\n", sensor_name(s), sensor_last(s), sensor_rejected(s));
        } else {
            sensor_destroy(s);
            s = NULL;
            puts("destroyed");
        }
    }
    clearn_measure_end();
    sensor_destroy(s);
    return 0;
}
