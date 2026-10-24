---
title: "Telemetry processor"
---

A ground station received a telemetry log: lines `ID TIME VALUE` (up to 10⁶ lines, up to 100 characters each). A line
is **correct** when it holds exactly three integers and nothing else, `ID > 0`, `TIME ≥ 0`, and the value is from
−100000 to 100000. All other lines are corrupted.

In `telemetry.c` implement the function from `telemetry.h`:

```c
typedef struct {
    int id;       /* sensor ID */
    int count;    /* number of correct readings */
    int min, max; /* smallest and largest value */
    double avg;   /* mean value */
} SensorStats;

int analyze(char *const lines[], int n, SensorStats *out, int *rejected);
```

The function parses n lines, writes the number of corrupted ones into `*rejected`, and the statistics of each sensor
**sorted by ID** into `out`. It returns the number of sensors (or −1 if memory ran out). The `out` array already has
room for n elements. The expected complexity is O(n log n) time and O(n) memory.

A hidden program reads the log, calls the function and prints `bad K`, then one line per sensor:
`ID count min max mean` (the mean with two decimals).

```
7 100 20
3 101 -5
7 102 30
oops
3 103 15
```

Answer:

```
bad 1
3 2 -5 15 5.00
7 2 20 30 25.00
```
