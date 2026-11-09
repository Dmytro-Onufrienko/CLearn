---
title: "Message dispatcher"
---

## What to do

The ground station receives the drone's messages as a tagged union `Msg` (see the lesson) and keeps the
on-board state `State`. Write the handler of one message. A newer firmware may send types the station does not know
yet — they must be counted and skipped, not crash anything.

## What is given

The types are in `messages.h` (read-only):

```c
void apply(State *s, const Msg *m);
```

`MSG_GPS`: store the coordinates, `has_fix = 1`. `MSG_BATTERY`: `min_mv` = the smaller of the current and the new
one. `MSG_STATUS`: add the flags to `flags` with bitwise OR. Any other type: `unknown++`. The hidden program builds
the messages, calls `apply` for each and prints the final state.

## Input

The first line is q (1 ≤ q ≤ 100 000). Then q lines: `G lat lon` (millionths of a degree), `B mv`, `S flags`
(a hex number) or `X type value` (a message of an unknown type with an arbitrary number in the union).

## Output

Four lines: `fix lat lon` or `nofix`; `battery mv` or `battery none`; `flags 0x…` (8 hex digits);
`unknown N`.

## Example explained

`G 50450100 30523400`, `B 11870`, `S 5`, `B 11500` → `fix 50450100 30523400`, `battery 11500`,
`flags 0x00000005`, `unknown 0`.

## Edge cases

Messages of unknown types (including 0 and negative ones), several GPS messages (the last one wins), no
battery message at all, flags that accumulate.
