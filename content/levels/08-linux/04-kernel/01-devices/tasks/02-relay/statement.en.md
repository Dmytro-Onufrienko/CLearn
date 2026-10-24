---
title: "A ground telemetry relay"
---

The level's capstone task. A ground station receives a drone's UDP telemetry and hands the latest state to several
operators over TCP. The header `relay.h` (do not change it):

```c
int relay(int udp_fd, int listen_fd);
```

`udp_fd` is already bound, `listen_fd` is already listening. One thread, one loop on `poll`:

- **A drone packet** (UDP): 4 bytes of number (big-endian), the state text, 1 checksum byte — the XOR of all the
  preceding bytes. A packet shorter than 5 bytes or with a wrong sum is **bad** (`bad`) and ignored. A number not
  greater than the largest accepted one is **stale** (`stale`) and ignored. Otherwise the packet is accepted:
  `received`, and the numbers skipped between it and the previous accepted one are added to `lost`.
- **The state** is the line `STATE number text\n` of the latest accepted packet (before the first one — `STATE
  none\n`). Every accepted packet is sent to all connected operators.
- **A new operator** (up to 8) gets the current state right after `accept`.
- **`SIGTERM`**: the handler only sets a flag (`sigaction`); the loop notices it (`poll` with a 100 ms timeout or
  `EINTR`), sends every operator `BYE received R lost L stale S bad B\n`, closes the connections and returns 0.

A hidden program: a child process plays the drone and the operators following a script from the input
(`connect NAME`, `packet NUMBER TEXT`, `corrupt NUMBER TEXT` — with a wrong sum, `stop` — send `SIGTERM`) and prints
everything the operators received.

```
connect A
packet 1 alt=10 bat=95
packet 2 alt=25 bat=95
corrupt 3 alt=40 bat=94
connect B
packet 2 alt=25 bat=95
packet 5 alt=60 bat=93
stop
```

Answer:

```
A: STATE none
A: STATE 1 alt=10 bat=95
A: STATE 2 alt=25 bat=95
B: STATE 2 alt=25 bat=95
A: STATE 5 alt=60 bat=93
B: STATE 5 alt=60 bat=93
A: BYE received 3 lost 2 stale 1 bad 1
A: closed
B: BYE received 3 lost 2 stale 1 bad 1
B: closed
relay returned 0
```
