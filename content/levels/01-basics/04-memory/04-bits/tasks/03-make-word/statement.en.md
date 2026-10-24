---
title: "Two bytes into a word"
---

A sensor sends a 16-bit value as two bytes: the high one first, then the low one. Write
`uint16_t make_word(uint8_t hi, uint8_t lo)` that assembles the word from them.

A hidden program reads pairs of bytes in hex and prints the word as four digits.

```
2
12 34
ff 00
```

Answer:

```
1234
ff00
```

```c
uint16_t make_word(uint8_t hi, uint8_t lo);
```
