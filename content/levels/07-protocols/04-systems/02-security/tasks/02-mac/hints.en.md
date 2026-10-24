## Direction

The tag from `siphash24`: `uint32_t tag = (uint32_t)siphash24(key, frame, n - 4);`, byte i of the tag is `tag >> (8 * i)`.

## Key idea

A loop that stops at the first mismatch (like `memcmp`) runs shorter for a forgery wrong in the first byte — and that time can be measured.

## Near solution

`uint8_t diff = 0; for (int i = 0; i < 4; i++) diff |= frame[n - 4 + i] ^ (uint8_t)(tag >> (8 * i)); return diff == 0;`
