---
title: "A status word"
---

## What to do

Every second a flight controller sends a 16-bit status word:

| Bits | Field |
|---|---|
| 0 | `armed` |
| 1 | `failsafe` |
| 2–3 | reserved, must be 0 |
| 4–7 | `mode` — the mode, 0–9 allowed |
| 8–15 | `battery` — charge in percent, 0–100 allowed |

Write the decoding function with C23 features: masks and shifts as `constexpr` constants with binary literals and digit
separators (`0b1111'0000`), the pointer check with `nullptr`. The standard in this task is fixed: C23.

## What is given

The header `status.h` (do not change it):

```c
typedef struct {
    bool armed;
    bool failsafe;
    unsigned mode;       /* 0..9 */
    unsigned battery;    /* percent, 0..100 */
} Status;

[[nodiscard]] bool decode_status(uint16_t word, Status *out);
```

The function fills `*out` and returns `true`. If the reserved bits are non-zero, the mode is above 9, the charge is
above 100 or `out` is `nullptr`, it returns `false` and leaves `*out` unchanged. For each query a hidden program puts
"garbage" into the struct, calls the function and prints the result. You do not need to read anything from the
keyboard.

## Input

The first line is the number of queries q (1 ≤ q ≤ 100). Then q lines: `w <word>` — decode the word into the struct,
or `null <word>` — call the function with `out = nullptr`. The word is four hex digits.

## Output

For `w`, `armed=… failsafe=… mode=… battery=…` or `invalid, kept mode=99 battery=999` (the struct did not change). For
`null`, `null 0`.

## Example explained

`5731`: the high byte `0x57` = 87 — charge 87%; the low `0x31` = `0011 0001`: bits 4–7 give mode 3, bit 0 is `armed`,
`failsafe` is not set, the reserved bits 2–3 are zero.

## Edge cases

Charge exactly 100 and 101, mode 9 and 10, a reserved bit set, all flags, a call with `nullptr`.
