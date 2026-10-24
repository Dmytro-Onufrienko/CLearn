---
title: "An echo server"
---

Write

```c
ssize_t echo_once(int listen_fd);
```

that accepts (`accept`) one connection on a socket that is already listening and sends back to the client everything
it sends — until the client closes its side (`read` returns 0). Then it closes the connection and returns the number of
bytes passed back (−1 on an error).

A hidden program runs a client in a child process: it sends the input in 5-byte pieces, closes writing, reads the reply
to the end and checks that it matches.

```
hello, ground station
```

Answer:

```
client got back 22 bytes, identical
server echoed 22 bytes
```
