## Напрям

Налаштування EXTI — як у попередній задачі, без світлодіода.

## Ключова ідея

Лише спадний фронт (`FTSR`): якщо ввімкнути й `RTSR`, відпускання теж рахуватиметься як натискання.

## Майже рішення

У `main`: `uint32_t seen = 0; for (;;) { uint32_t now = presses; if (now != seen) { seen = now; printf("press %lu\n", (unsigned long)now); } __WFI(); }`
