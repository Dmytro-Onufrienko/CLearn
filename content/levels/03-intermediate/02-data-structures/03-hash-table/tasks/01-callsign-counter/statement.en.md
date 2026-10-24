---
title: "Callsign counter"
---

A radio log has n callsigns (1 ≤ n ≤ 10⁶), each up to 15 Latin letters and digits. Print each distinct callsign and
how many times it appeared, in order of **first appearance**.

There can be up to n distinct callsigns, so searching a list of seen ones is O(n²). A hash table is needed.

```
6
Sokil
Orel
Sokil
Berkut
Sokil
Orel
```

Answer:

```
Sokil 3
Orel 2
Berkut 1
```
