long cell_index(long x, long y, long size, long width) {
    return (y / size) * width + (x / size) % width;
}
