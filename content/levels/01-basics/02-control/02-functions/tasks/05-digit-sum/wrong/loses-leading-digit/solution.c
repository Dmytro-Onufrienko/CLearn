int digit_sum(int x) {
    int s = 0;
    while (x > 9) {
        s += x % 10;
        x /= 10;
    }
    return s;
}
