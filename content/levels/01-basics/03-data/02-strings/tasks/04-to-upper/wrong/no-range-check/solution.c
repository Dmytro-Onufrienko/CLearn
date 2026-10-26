void to_upper(char *s) {
    for (; *s != '\0'; s++)
        if (*s != ' ') *s = *s - 32;
}
