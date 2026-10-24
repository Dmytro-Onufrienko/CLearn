---
title: "Register fields"
---

The alternate function of pin n is a 4-bit field in `AFR[n / 8]` at bits `4·(n % 8) … 4·(n % 8) + 3`. In `af.c` write:

```c
void set_af(GPIO_TypeDef *port, unsigned pin, unsigned af);      /* pin 0..15, af 0..15 */
unsigned get_af(const GPIO_TypeDef *port, unsigned pin);
```

`set_af` changes only its pin's field. A hidden program fills `GPIOB->AFR[0]` with the old value `0x11111111`, calls
`set_af` for `pin function` pairs, and prints both registers and the result of `get_af`.

```
3
2 4
9 7
15 2
```

Answer:

```
AFR 11111411 20000070
get 4 7 2
```
