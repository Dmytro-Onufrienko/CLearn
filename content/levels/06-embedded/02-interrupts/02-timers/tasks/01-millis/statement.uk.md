---
title: "Мілісекундний годинник"
---

Напиши у `time.c` три функції на основі SysTick:

```c
void ticks_init(void);        /* SysTick every 1 ms */
uint32_t millis(void);        /* milliseconds since ticks_init */
void delay_ms(uint32_t ms);   /* sleep at least ms - 1 and at most ms + 1 milliseconds */
```

і обробник `SysTick_Handler`, що рахує мілісекунди. `delay_ms` не крутить порожній цикл, а спить (`__WFI()`) між
тиками. Частота ядра — `SystemCoreClock` (8 МГц).

Прихована програма чотири рази перемикає LD2 з `delay_ms(5)` між перемиканнями; система перевіряє проміжки на виводі.

Відповідь:

```
millis in range 1
```
