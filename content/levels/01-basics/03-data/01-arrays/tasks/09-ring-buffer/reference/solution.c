#define RB_SIZE 8

static int buf[RB_SIZE];
static int head, tail, count;

int rb_push(int byte) {
    if (count == RB_SIZE) return 0;
    buf[head] = byte;
    head = (head + 1) % RB_SIZE;
    count++;
    return 1;
}

int rb_pop(void) {
    if (count == 0) return -1;
    int b = buf[tail];
    tail = (tail + 1) % RB_SIZE;
    count--;
    return b;
}
