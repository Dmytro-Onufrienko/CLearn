---
title: "Telemetry over UDP"
---

A ground station measures the quality of a radio link. Every telemetry UDP packet starts with a 4-byte number
(big-endian, 0…1023); the packet with number `UDP_END` (`0xFFFFFFFF`) is the last. Following the header `udp.h` (do not
change it), write

```c
void udp_collect(int fd, UdpStats *st);
```

that receives packets from socket `fd` (`recv`) up to `UDP_END` and fills in:

- `received` — how many **distinct** numbers arrived;
- `duplicates` — how many packets had a number already seen;
- `reordered` — how many new numbers were smaller than the largest that arrived before them;
- `lost` — how many numbers between the smallest and the largest received never arrived.

A hidden program sends packets from a child process with the numbers from the input — in the given order, with
duplicates and gaps, as on a real radio link.

```
1 2 2 5 4 7
```

Answer:

```
received 5, duplicates 1, reordered 1, lost 2
```
