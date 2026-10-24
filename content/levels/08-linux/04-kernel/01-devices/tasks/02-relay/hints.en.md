## Direction

Put together the previous tasks: a `SIGTERM` handler with a flag, `poll` over two descriptors (`udp_fd` and `listen_fd`), an array of operator descriptors, "write it all".

## Key idea

The XOR of all bytes of a good packet, checksum included, is 0 — one check instead of two. A 100 ms `poll` timeout guarantees the flag is checked even if the signal arrived between the check and `poll`.

## Near solution

Keep the state as a ready line (`snprintf` into a buffer) — send it to a new operator and to everyone after every accepted packet. The packet text is `n - 5` bytes from `pkt + 4`: `%.*s`.
