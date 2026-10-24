---
title: "Checking authenticity"
---

A command frame is a payload followed by a 4-byte **tag**: the low 32 bits of SipHash-2-4 of the payload under a secret
128-bit key, little-endian. The `siphash24` function comes from `mac.h` / `mac.c` (do not change them). In `verify.c`
write:

```c
bool frame_verify(const uint8_t *frame, size_t n, const uint8_t key[16]);
```

- a frame shorter than the tag — `false`;
- compute the tag of the first `n − 4` bytes and compare it with the last four;
- compare **without an early exit**: the check's time must not depend on which byte of the tag differs (accumulate
  `diff |= a ^ b` over all the bytes).

A hidden program checks the frames, then measures the cycles of checking two forgeries — wrong in the first and in the
last tag byte — and compares them (allowing a few cycles of measurement error).
