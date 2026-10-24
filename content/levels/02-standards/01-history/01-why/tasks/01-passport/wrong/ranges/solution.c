const char *standard_name(long version) {
    if (version >= 202311) return "C23";
    if (version >= 201710) return "C17";
    if (version >= 201112) return "C11";
    if (version >= 199901) return "C99";
    if (version >= 199409) return "C95";
    return "C89";
}
