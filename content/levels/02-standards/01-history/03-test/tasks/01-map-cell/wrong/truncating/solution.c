long cell_index(long x, long y, long size, long width) {
    long col = (x / size) % width;
    if (col < 0) col += width;
    return (y / size) * width + col;
}
