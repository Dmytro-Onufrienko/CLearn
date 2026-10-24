## Direction

Keep each child's PID in an array: then the parent can wait for each one separately and in the right order.

## Key idea

`waitpid` returns not the code but a **status**: the code in it is `WEXITSTATUS(status)`, and only if `WIFEXITED(status)`.

## Near solution

The child: `if (pid == 0) _exit(codes[i]);` — `_exit` exactly, so it does not run the parent's code or flush someone else's `stdio` buffers.
