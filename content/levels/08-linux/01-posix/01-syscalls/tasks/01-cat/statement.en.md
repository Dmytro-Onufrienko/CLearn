---
title: "cat with system calls"
---

Write a program that copies all of its input to its output **with system calls only**: `read(0, …)` in 4096-byte
blocks and `write(1, …)` — no `stdio`. The input may be empty or longer than a block. Write exactly as many bytes as
were read, and keep writing if `write` wrote only part of them.

```
hello
world
```

The answer is the same.
