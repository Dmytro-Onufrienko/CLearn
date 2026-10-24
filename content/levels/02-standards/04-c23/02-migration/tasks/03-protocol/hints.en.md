## Direction

Encoding: check `cap`, write the 6 header bytes, `memcpy` the data, the checksum at the end. Decoding is the same steps in reverse, with checks.

## Key idea

High byte first: `out[2] = (uint8_t)(f->seq >> 8); out[3] = (uint8_t)f->seq;` and back `(uint16_t)(in[2] << 8 | in[3])`. A `memcpy` of the whole number would give the platform's order (little-endian), not the protocol's.

## Near solution

In `frame_decode`: `if (n < FRAME_OVERHEAD || in[0] != FRAME_SYNC) return NULL;`, read `len`, check `n == FRAME_OVERHEAD + len`, XOR the first `n − 1` bytes and compare with the last one, then `malloc(sizeof *f + len)`.
