---
title: "Frames over TCP"
---

TCP has no message boundaries, so commands are packed into frames: 2 bytes of length in **network order**
(big-endian), then that many bytes of data. The header `frame.h` (do not change it):

```c
int send_frame(int fd, const void *data, uint16_t len);
int recv_frame(int fd, void *buf, size_t cap);
```

- `send_frame` sends the header and the data completely; 0 is success, −1 an error;
- `recv_frame` reads exactly one frame and returns the data length; −1 if the connection closed or broke, −2 if the
  data does not fit into `cap`.

A hidden program sends every input line as a frame, but very slowly — in 3-byte pieces, and at the end a `bye` frame
through your `send_frame`. The receiver prints frames until −1.

```
arm
takeoff 15
```

Answer:

```
frame 0 (3 bytes): arm
frame 1 (10 bytes): takeoff 15
frame 2 (3 bytes): bye
end: -1
```
