#define RB_SIZE 8

static int buf[RB_SIZE];
static int count;

int rb_push(int byte) {
    if (count == RB_SIZE) return 0;
    buf[count++] = byte;
    return 1;
}

int rb_pop(void) {
    if (count == 0) return -1;
    return buf[--count];
}
