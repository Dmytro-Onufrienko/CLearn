A handler with a single flag is the only safe pattern: `printf`, `malloc` and most library functions in a handler can corrupt the state the signal interrupted.
