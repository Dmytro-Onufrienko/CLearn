---
title: "An event log"
---

An on-board log is lines `time_ms event`. For every event type count the occurrences and the time of the first and the
last one. Print the types in alphabetical order (as `std::string` compares them), and at the end the total number of
events.

Use `std::map<std::string, …>`: it keeps the keys sorted by itself.

```
100 gps
150 imu
300 gps
420 battery
```

Answer:

```
battery: count 1, first 420, last 420
gps: count 2, first 100, last 300
imu: count 1, first 150, last 150
total 4
```
