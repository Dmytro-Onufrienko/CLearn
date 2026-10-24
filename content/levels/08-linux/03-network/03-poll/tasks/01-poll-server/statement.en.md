---
title: "A poll server"
---

Write an echo server for several clients **at once**, in one thread:

```c
int serve(int listen_fd, int clients);
```

- it accepts exactly `clients` connections (1…8) on a socket that is already listening;
- whatever any client sends, it sends straight back to that client;
- a client that closed the connection (`read` returned 0) is closed and removed;
- it returns when all have been accepted and all have closed; the result is how many bytes were sent back in total.

A hidden program connects all the clients at once, then sends messages from different clients in an arbitrary order
and waits for the reply to each one. A server that serves clients one after another hangs here. The first input line
is the number of clients, then `client text`.

```
2
1 status?
0 arm
1 bye
```

Answer:

```
client 1: status?
client 0: arm
client 1: bye
echoed 13 bytes
```
