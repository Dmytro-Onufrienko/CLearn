## Direction

Keep a copy of descriptor 1 (`dup(1)`), put the file in its place (`dup2(fd, 1)`), and after `fn()` put the saved one back.

## Key idea

`printf` writes into the `stdio` buffer, not straight into the descriptor. Before every change of descriptor 1 — `fflush(stdout)`, otherwise lines land in the wrong place.

## Near solution

`fflush(stdout); int saved = dup(1); int fd = open(path, O_WRONLY | O_CREAT | O_TRUNC, 0644); dup2(fd, 1); close(fd); fn(); fflush(stdout); dup2(saved, 1); close(saved);`
