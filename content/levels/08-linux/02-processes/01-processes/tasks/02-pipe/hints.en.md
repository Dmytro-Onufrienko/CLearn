## Direction

`pipe(fds)` before `fork`: then both processes have both ends. Each closes the one it does not use.

## Key idea

The child gets end of data (`read` returns 0) only when **all** write ends are closed — both in the parent and in the child itself.

## Near solution

The parent: `close(fds[0]);` write all the numbers, `close(fds[1]);`, and only then `waitpid`. The child: `close(fds[1]);` read while `read` returns 4 bytes. Before `fork` — `fflush(stdout)`.
