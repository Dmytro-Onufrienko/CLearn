A ring buffer is the most common data structure in firmware: UART, ADC with DMA, event logs. Memory is
fixed, no `malloc`, every operation is O(1). The classic trap: without a counter, "empty" and "full" look the same
(`head == tail`), so one slot is often sacrificed — and a buffer of 8 holds only 7. When the size is a power of two,
`% RB_SIZE` is replaced with `& (RB_SIZE - 1)`: Cortex-M0 has no hardware division. If `rb_push` runs in an
interrupt and `rb_pop` in the main loop, the state variables must also be `volatile` (topic "Qualifiers").
