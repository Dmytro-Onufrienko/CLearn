static long floor_div(long a, long b) {
    long q = a / b;
    if (a % b != 0 && (a < 0) != (b < 0)) q--;
    return q;
}

long cell_index(long x, long y, long size, long width) {
    long col = floor_div(x, size) % width;
    if (col < 0) col += width;
    return floor_div(y, size) * width + col;
}
