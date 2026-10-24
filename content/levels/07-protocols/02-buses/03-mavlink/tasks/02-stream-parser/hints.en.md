## Direction

States: `STX, LEN, SEQ, SYS, COMP, MSG, PAYLOAD, CRC1, CRC2`. Accumulate the CRC with each byte from `LEN` to the end of the payload, and add `CRC_EXTRA` in `CRC2`, when the `MSGID` is known.

## Key idea

An empty payload (`LEN` = 0) goes straight from `MSG` to `CRC1`. Check a known type's frame length separately: the CRC can match even for a wrong `LEN`.

## Near solution

Losses across 255: `p->lost += (uint8_t)(seq - p->last_seq - 1);` — the conversion to `uint8_t` gives the difference modulo 256.
