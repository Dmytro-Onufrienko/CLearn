---
title: "Read the assembly"
---

This is what the compiler (Clang, `-Os`, Cortex-M0) made of the function

```c
int mystery(const int16_t *a, int n, int limit);
```

```asm
mystery:
	push	{r4, r5, r6, r7, lr}
	sub	sp, #4
	cmp	r1, #1
	blt	.LBB0_7
	rsbs	r3, r2, #0
	str	r3, [sp]
	movs	r5, #0
	mov	r3, r5
.LBB0_2:
	ldrh	r4, [r0]
	sxth	r4, r4
	movs	r6, #1
	ldr	r7, [sp]
	cmp	r4, r7
	mov	r7, r6
	blt	.LBB0_4
	mov	r7, r5
.LBB0_4:
	cmp	r2, r4
	blt	.LBB0_6
	mov	r6, r5
.LBB0_6:
	orrs	r6, r7
	adds	r3, r3, r6
	adds	r0, r0, #2
	subs	r1, r1, #1
	beq	.LBB0_8
	b	.LBB0_2
.LBB0_7:
	movs	r3, #0
.LBB0_8:
	mov	r0, r3
	add	sp, #4
	pop	{r4, r5, r6, r7, pc}
```

Write a C function that does the same (n up to 10⁶, `limit` ≥ 0).

Reminder: the arguments are `r0` (`a`), `r1` (`n`), `r2` (`limit`); the result is `r0`; `ldrh` + `sxth` read an
`int16_t`; `rsbs r3, r2, #0` is `r3 = −r2`; `blt` means "branch if less than (signed)".

```
5 100
50 -150 100 101 -100
```

Answer: `2`.
