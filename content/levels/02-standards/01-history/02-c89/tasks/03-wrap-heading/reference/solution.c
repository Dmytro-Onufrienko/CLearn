int wrap_heading(long deg) {
    long r = deg % 360;
    if (r < 0) r += 360;
    return (int)r;
}
