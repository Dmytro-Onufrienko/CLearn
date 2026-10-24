---
title: "A read timeout"
---

If a drone is silent for longer than a few hundred milliseconds, the ground station must notice it rather than hang in
`read`. Write

```c
ssize_t read_timeout(int fd, void *buf, size_t n, int ms);
```

- it waits for data on `fd` for no longer than `ms` milliseconds (`poll`);
- data or end of data — it returns the result of `read` (bytes or 0);
- the time ran out — it returns −2; another error — −1; `EINTR` — wait again.

A hidden program reads a pipe byte by byte with a 100 ms timeout; another process writes lines with pauses. Every input
line is `pause_ms text`: 0 — the line is already in the pipe, 500 — it arrives half a second later. The program marks
the pauses during which the timeout fired.

```
0 heartbeat 1
500 heartbeat 2
0 heartbeat 3
```

Answer:

```
line: heartbeat 1
(no data for a while)
line: heartbeat 2
line: heartbeat 3
end of stream
```
