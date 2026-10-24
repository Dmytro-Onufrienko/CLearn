const char *standard_name(long version) {
    switch (version) {
    case 0: return "C89";
    case 199409: return "C95";
    case 199901: return "C99";
    case 201112: return "C11";
    case 201710: return "C17";
    case 202311: return "C23";
    default: return "unknown";
    }
}
