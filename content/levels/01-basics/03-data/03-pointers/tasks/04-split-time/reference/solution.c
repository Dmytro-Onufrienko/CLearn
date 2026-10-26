void split_time(int total, int *h, int *m, int *s) {
    *h = total / 3600;
    *m = total % 3600 / 60;
    *s = total % 60;
}
