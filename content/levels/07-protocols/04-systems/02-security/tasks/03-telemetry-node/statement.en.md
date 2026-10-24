---
title: "An on-board telemetry node"
---

The level's capstone task. The node receives commands from the console (USART2) and answers on it. The format is like
NMEA:

```
$CMD,<seq>,<NAME>*HH
```

where `HH` is the XOR of all characters between `$` and `*` as two hex digits. Answers use the same format (`HH` in
upper case).

| Command | Answer |
|---|---|
| `PING` | `$ACK,<seq>,PONG*HH` |
| `TEMP` | `$TEMP,<seq>,<°C with two decimals>*HH` — from the LM75 sensor (I2C1, address 0x48) |
| `STAT` | `$STAT,<seq>,ok=N,bad=N,replay=N*HH` |
| other | `$NAK,<seq>,UNKNOWN*HH` |

The rules:

- receive bytes **in the interrupt** into a ring buffer, assemble and process lines in the main loop; `__WFI()` between
  events;
- ignore lines that do not start with `$` silently;
- a wrong sum, a missing `*HH`, not three fields, a first field other than `CMD` or a non-numeric `seq` — `bad + 1`, no
  answer;
- **replay**: `seq` must be greater than the last accepted one; otherwise `replay + 1` and the answer
  `$NAK,<seq>,REPLAY*HH`;
- `ok` counts executed `PING`, `TEMP` and `STAT` (the current `STAT` is already counted in its own answer); an unknown
  command updates the last `seq` but not `ok`.

```
$CMD,1,PING*6B
$CMD,2,TEMP*74
```

Answer (the sensor reads 23.5 °C):

```
$ACK,1,PONG*6E
$TEMP,2,23.50*14
```
