## Direction

`scanf("%x", &v)` reads a hex number into an `unsigned`.

## Key idea

Write the number into `value`, read `bytes[0]`…`bytes[3]`. The memory order is little-endian: the low byte comes first.

## Near solution

`union packet p; p.value = v; printf("%02x %02x %02x %02x\n", p.bytes[0], p.bytes[1], p.bytes[2], p.bytes[3]);`
