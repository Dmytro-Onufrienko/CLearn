---
title: "Where the compiler puts padding"
---

## What to do

Before describing a packet with a struct, you need to know where the compiler inserts empty bytes (alignment). Compute
the layout of the fields of a struct by the rules that hold for simple types on this platform (and on ARM Cortex-M):

- the alignment of each type equals its size: `char`, `int8_t`, `uint8_t` — 1; `int16_t`, `uint16_t` — 2;
  `int32_t`, `uint32_t`, `float` — 4; `int64_t`, `uint64_t`, `double` — 8;
- a field goes at the nearest offset that is a multiple of its alignment, not before the end of the previous field;
- the alignment of the struct is the largest alignment of its fields; the struct size is padded at the end to a
  multiple of it, so that each element of an array is aligned too.

## Input

The first line is the number of fields n (1 ≤ n ≤ 10⁵). The second is n type names from the list above, separated by
spaces, in the order the fields are declared.

## Output

n lines `<type> <offset>` — the offset of each field from the start of the struct, then a line
`size <size> align <alignment> padding <total empty bytes>`.

## Example explained

`uint8_t` goes at offset 0. `uint32_t` must be at a multiple of 4, so byte 0 is followed by 3 empty bytes, and the field
starts at 4 and ends at 8. `uint8_t` goes at 8. The struct is aligned to 4, so the size 9 is padded to 12: 3 more empty
bytes, 6 in total.

## Edge cases

Fields that need no padding at all, `double` after `char` (7 empty bytes), padding only at the end of the struct, a
single field.
