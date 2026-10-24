## Direction

Without a handler the default action of `SIGTERM` is to end the process at once, so the program never gets to save anything.

## Key idea

In a handler it is only safe to write a `volatile sig_atomic_t` flag; all the work happens in the main loop after checking the flag.

## Near solution

`struct sigaction sa; memset(&sa, 0, sizeof sa); sa.sa_handler = on_term; sigemptyset(&sa.sa_mask); sigaction(SIGTERM, &sa, NULL);`
