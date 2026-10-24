---
title: "A ring log in a file"
---

A flight log has a fixed size: `capacity` records of 32 bytes, with new records overwriting the oldest. The header
`rlog.h` (do not change it) declares

```c
void rlog_write(int fd, unsigned capacity, uint32_t seq, const char *msg);
```

Write record number `seq` into **slot** `seq % capacity` of the open file (offset `slot × 32`): 4 bytes of `seq`
(little-endian), then the message — up to 28 bytes, the rest zeros. The file must not grow beyond `capacity × 32`
bytes.

A hidden program writes the input lines with numbers 0, 1, 2…, then prints the file size and the records in increasing
order of number. The first input line is `capacity`.

```
2
takeoff
climb
cruise
```

Answer:

```
size 64
1 climb
2 cruise
```
