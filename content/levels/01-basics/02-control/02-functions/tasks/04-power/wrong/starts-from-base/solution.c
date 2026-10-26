long long power(int base, int exp) {
    long long r = base;
    for (int i = 1; i < exp; i++) r *= base;
    return r;
}
