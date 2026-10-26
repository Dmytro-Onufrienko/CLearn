## Direction

Writing straight into `buf` is not allowed: until the string is built, its length is unknown. Build it somewhere else first.

## Key idea

The longest string is `v` + three 10-digit numbers + two dots + `'\0'`, that is 34 bytes. A local array of 40 bytes always holds the result of `sprintf`, and `sprintf` returns the length.

## Near solution

`char tmp[40]; int len = sprintf(tmp, "v%u.%u.%u", major, minor, patch); if ((size_t)len + 1 > cap) return -1; memcpy(buf, tmp, len + 1); return len;`
