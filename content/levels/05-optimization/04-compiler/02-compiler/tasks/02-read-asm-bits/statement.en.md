---
title: "Another listing"
---

The function

```c
uint32_t mystery2(uint32_t x, uint32_t y);
```

after compilation (Clang, `-Os`, Cortex-M0):

```asm
mystery2:
	cmp	r0, r1
	bls	.LBB1_2
	subs	r0, r0, r1
	lsrs	r0, r0, #1
	bx	lr
.LBB1_2:
	movs	r2, #7
	ands	r0, r2
	lsls	r1, r1, #3
	adds	r0, r1, r0
	bx	lr
```

Write it in C. Mind the kind of branch: `bls` is "lower or same" for **unsigned** numbers.

```
3
10 4
4 10
4294967295 1
```

Answer:

```
3
84
2147483647
```
