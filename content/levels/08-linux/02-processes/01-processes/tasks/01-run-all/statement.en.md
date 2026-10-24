---
title: "Starting and waiting"
---

A supervisor starts n service processes and collects their exit codes. Write

```c
int run_all(int n, const int codes[]);
```

- start n child processes (`fork`); child i exits at once with code `codes[i]` (`_exit`);
- wait for each one (`waitpid` with its PID) in the order they were started and print `child i: exit CODE`;
- return how many children exited with a non-zero code.

Codes are from 0 to 255.

```
3
0 2 0
```

Answer:

```
child 0: exit 0
child 1: exit 2
child 2: exit 0
failed 1
```
