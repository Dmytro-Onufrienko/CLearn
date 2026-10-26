## Direction

A struct with the fields `uint8_t`, `uint8_t`, `uint16_t`, `uint32_t` in this order is already 8 bytes with no padding. The second field is an anonymous `union` of `uint8_t flags` and an anonymous `struct` with bit fields `uint8_t ack : 1; …`.

## Key idea

Checks: `_Static_assert(sizeof(Header) == 8, "…")` and `offsetof` for the fields. Build the numbers from the wire with shifts: `(uint16_t)(b[2] << 8 | b[3])` — then the result does not depend on the platform's byte order. The reserved bits are `b[1] & 0xF8`.

## Near solution

`if (b[0] != 2 || (b[1] & 0xF8u)) return false; out->version = b[0]; out->flags = b[1]; out->seq = …; out->timestamp = (uint32_t)b[4] << 24 | (uint32_t)b[5] << 16 | (uint32_t)b[6] << 8 | b[7]; return true;`
