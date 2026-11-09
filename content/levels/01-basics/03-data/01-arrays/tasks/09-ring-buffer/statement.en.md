---
title: "UART ring buffer"
---

## What to do

The UART interrupt puts received bytes into a buffer, and the main loop takes them out in the same order. The
buffer is an 8-byte array in which the "head" (where to write) and the "tail" (where to read) go round in a circle.
Implement two functions. When the buffer is full, a new byte is dropped (most UART drivers behave this way).

## What is given

```c
#define RB_SIZE 8
int rb_push(int byte);   /* 1 — stored, 0 — buffer full, byte dropped */
int rb_pop(void);        /* the oldest byte, or -1 if the buffer is empty */
```

Keep the buffer state (the array and indices) in `static` variables of your file. The buffer must hold exactly 8
bytes. The hidden program runs the commands and prints the results.

## Input

The first line is the number of commands q (1 ≤ q ≤ 100 000). Then q lines: `+ v` (put byte v, 0 ≤ v ≤ 255)
or `-` (take a byte).

## Output

For `+` — `ok` or `full`, for `-` — the byte or `empty`.

## Example explained

After 8 `+` commands the buffer is full, and the ninth gives `full`. Then `-` returns the oldest byte, and the
slot is free for a new one.

## Edge cases

Indices wrap from 7 to 0 many times; filling and emptying alternate; 8 bytes is "full", not "one less".
