## Direction

`/proc/meminfo` is lines `Name:   number kB`: read with `fgets` and try `sscanf(line, "MemTotal: %ld kB", &kb)` — for other lines it returns 0.

## Key idea

In `/proc/<pid>/stat` the name in parentheses may contain anything but a newline. The last `)` in the line is surely the end of the name: `strrchr(line, ')')`, and the state is one space after it.

## Near solution

`snprintf(path, sizeof path, "/proc/%d/stat", pid); f = fopen(path, "r"); if (!f) return '?'; fgets(line, …); p = strrchr(line, ')'); return p[2];`
