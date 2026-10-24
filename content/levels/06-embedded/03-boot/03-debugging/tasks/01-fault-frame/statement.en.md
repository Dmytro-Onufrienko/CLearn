---
title: "Analysing a HardFault"
---

The HardFault handler passes to `void fault_report(const uint32_t frame[8], uint32_t exc_return)` the exception frame
(`r0, r1, r2, r3, r12, lr, pc, xpsr`) and the `EXC_RETURN` value from `lr` on entry to the handler. Write it in
`fault.c` — it prints one line:

```
fault pc=PPPPPPPP lr=LLLLLLLL exception E stack S T
```

- `pc` and `lr` from the frame, eight hex digits (`lr` without the Thumb bit);
- `E` is the exception number, the low 6 bits of `xpsr`;
- `S` is `PSP` if bit 2 of `exc_return` is 1, otherwise `MSP`;
- `T` is `thumb` if bit 24 of `xpsr` is set, otherwise `no-thumb` (on Cortex-M it means someone jumped to an even
  address).

```
1
0 1 2 3 c 08000123 080001a4 01000003 fffffff9
```

Answer: `fault pc=080001a4 lr=08000122 exception 3 stack MSP thumb`
