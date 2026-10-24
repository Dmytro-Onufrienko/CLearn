---
title: "A pipeline"
---

The parent process reads integers from the input and passes them to a child through a `pipe` (each one as a 4-byte
`int32_t`). The child counts them and sums them, prints

```
child: N values, sum S
```

and exits with code 0. The parent, after waiting for the child, prints `parent: child exited with CODE`.

```
1 2 3
```

Answer:

```
child: 3 values, sum 6
parent: child exited with 0
```
