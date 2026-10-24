---
title: "Fix the undefined behaviour"
---

The program below should read n readings (1 ≤ n ≤ 10⁶, integers from −10⁹ to 10⁹) and print:

```
min max checksum
```

where `checksum` is the sum of all values modulo 2³² (as a `uint32_t`), eight hex digits. It has several sources of
undefined behaviour: uninitialized variables, signed overflow, out-of-bounds access and a large array on the stack.
Fix them.

```
3
-5 10 -2
```

Answer: `-5 10 00000003`.
