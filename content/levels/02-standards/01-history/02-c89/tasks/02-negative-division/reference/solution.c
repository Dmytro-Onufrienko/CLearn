int floor_div(int a, int b) {
    int q = a / b;
    int r = a - q * b;
    if (r != 0 && ((r < 0) != (b < 0))) q--;
    return q;
}
