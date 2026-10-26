void to_upper(char *s) {
    for (; *s != '\0'; s++)
        if (*s >= 'a' && *s <= 'z') *s = *s - 'a' + 'A';
}
