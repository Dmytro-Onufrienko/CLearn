#include <stdio.h>
#include <clearn.h>

int rb_push(int byte);
int rb_pop(void);

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 1;
    clearn_measure_begin();
    for (int i = 0; i < q; i++) {
        char op;
        if (scanf(" %c", &op) != 1) return 1;
        if (op == '+') {
            int v;
            if (scanf("%d", &v) != 1) return 1;
            puts(rb_push(v) ? "ok" : "full");
        } else {
            int b = rb_pop();
            if (b < 0) puts("empty");
            else printf("%d\n", b);
        }
    }
    clearn_measure_end();
    return 0;
}
