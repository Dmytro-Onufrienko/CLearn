---
title: "Exact formats"
---

Write the function

```c
void print_frame(uint64_t timestamp_us, int8_t temperature, uint16_t voltage_mv, int32_t altitude_cm);
```

that prints a telemetry frame on one line:

```
t=5000000000 temp=-40 v=40000 alt=-12345
```

The code must be right on any platform, so use the formats from `<inttypes.h>`. A hidden program reads frames and
calls the function for each.
