Module state in `static` variables is visible only in `log.c`: other modules can have their own `count` without clashes, and the log can be changed only through its functions.
