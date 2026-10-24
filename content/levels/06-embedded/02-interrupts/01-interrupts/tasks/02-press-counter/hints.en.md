## Direction

The EXTI setup is as in the previous task, without the LED.

## Key idea

Only the falling edge (`FTSR`): with `RTSR` on too, a release also counts as a press.

## Near solution

In `main`: `uint32_t seen = 0; for (;;) { uint32_t now = presses; if (now != seen) { seen = now; printf("press %lu\n", (unsigned long)now); } __WFI(); }`
