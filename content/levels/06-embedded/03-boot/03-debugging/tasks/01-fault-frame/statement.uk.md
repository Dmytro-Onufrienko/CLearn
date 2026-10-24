---
title: "Аналіз HardFault"
---

Обробник HardFault передає у функцію `void fault_report(const uint32_t frame[8], uint32_t exc_return)` кадр
винятку (`r0, r1, r2, r3, r12, lr, pc, xpsr`) і значення `EXC_RETURN` з `lr` при вході в обробник. Напиши її у
`fault.c` — вона друкує один рядок:

```
fault pc=PPPPPPPP lr=LLLLLLLL exception E stack S T
```

- `pc` і `lr` — з кадру, вісім шістнадцяткових цифр (`lr` без молодшого біта Thumb);
- `E` — номер винятку, молодші 6 бітів `xpsr`;
- `S` — `PSP`, якщо біт 2 `exc_return` дорівнює 1, інакше `MSP`;
- `T` — `thumb`, якщо біт 24 `xpsr` встановлено, інакше `no-thumb` (на Cortex-M це означає, що хтось стрибнув за
  парною адресою).

```
1
0 1 2 3 c 08000123 080001a4 01000003 fffffff9
```

Відповідь: `fault pc=080001a4 lr=08000122 exception 3 stack MSP thumb`
