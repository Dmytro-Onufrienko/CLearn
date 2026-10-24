---
title: "Ще один лістинг"
---

Функція

```c
uint32_t mystery2(uint32_t x, uint32_t y);
```

після компіляції (Clang, `-Os`, Cortex-M0):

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

Напиши її на C. Зверни увагу на вид переходу: `bls` — «нижче або дорівнює» для **беззнакових** чисел.

```
3
10 4
4 10
4294967295 1
```

Відповідь:

```
3
84
2147483647
```
