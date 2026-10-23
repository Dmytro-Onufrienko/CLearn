---
title: "Parsing a command"
---

A ground station sends commands, one per line (up to 100 characters, up to 10⁶ lines):

- `SET <name> <integer>` — print `set <name> = <number>`;
- `GET <name>` — print `get <name>`;
- anything else (an unknown command, missing or extra parts, a number with letters) — print `error`.

A name is one word of up to 31 characters.

```
SET SPEED 42
GET SPEED
FLY HOME
```

Answer:

```
set SPEED = 42
get SPEED
error
```
