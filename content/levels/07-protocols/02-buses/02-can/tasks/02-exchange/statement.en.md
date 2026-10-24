---
title: "An exchange with a node"
---

The CAN bus has a second node: it answers every frame with the same data and identifier **+ 1**. Write firmware that,
for each request from the console (a line `identifier count bytes…`, everything hex except the count), sends a frame
with a standard identifier and prints the node's answer:

```
reply ID: data
```

(the answer's identifier and the data bytes)

- bxCAN: the clock, initialization mode, the bit rate (`BTR` — any value, **without** the `LBKM` loopback: a real bus
  is needed), filter 0 "accept everything", normal mode;
- transmission through mailbox 0 (`TIR`, `TDTR`, `TDLR`, `TDHR`, `TXRQ`); reception from FIFO 0, releasing the slot
  after reading (`RFOM0`).

```
2
123 2 2a 07
2a0 0
```

Answer:

```
reply 124: 2a 07
reply 2a1:
```
