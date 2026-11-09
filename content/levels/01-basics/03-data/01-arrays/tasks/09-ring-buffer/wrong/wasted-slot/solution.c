#define RB_SIZE 8

static int buf[RB_SIZE];
static int head, tail;

int rb_push(int byte) {
    if ((head + 1) % RB_SIZE == tail) return 0;
    buf[head] = byte;
    head = (head + 1) % RB_SIZE;
    return 1;
}

int rb_pop(void) {
    if (head == tail) return -1;
    int b = buf[tail];
    tail = (tail + 1) % RB_SIZE;
    return b;
}
