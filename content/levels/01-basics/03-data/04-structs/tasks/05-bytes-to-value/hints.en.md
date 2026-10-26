## Direction

Describe a `union` with two fields and for every value fill `bytes[0]`…`bytes[3]` with the bytes read.

## Key idea

`%x` reads into an `unsigned int`, not straight into a `uint8_t`: read into a temporary variable and assign it to the array element. Once all four bytes are written, the field `value` already holds the number; no shifting is needed.

## Near solution

`unsigned b; scanf("%x", &b); w.bytes[k] = (uint8_t)b; … printf("%08x\n", (unsigned)w.value);`
