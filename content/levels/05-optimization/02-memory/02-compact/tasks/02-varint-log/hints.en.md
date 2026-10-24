## Direction

Writing a varint: while `v >= 0x80` write `v | 0x80` (the low 7 bits with the flag) and `v >>= 7`; the last byte has no flag.

## Key idea

Reading: accumulate `value |= (byte & 0x7f) << shift`, `shift += 7`, while bytes with `0x80` keep coming. Do the shift in `uint32_t`.

## Near solution

Encoding: `prev = 0; for (i) { put(t[i] - prev); prev = t[i]; }`. Decoding: `prev += get(); t[count++] = prev;` until `len` bytes are consumed.
