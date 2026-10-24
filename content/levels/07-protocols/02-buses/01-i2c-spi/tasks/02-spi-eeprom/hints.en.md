## Direction

A byte exchange: write `DR` (as a `uint8_t`), wait for `RXNE`, read `DR`. Each command goes between `CS = 0` and `CS = 1`.

## Key idea

The room to the end of the page is `16 - addr % 16`. Write `min(n, room)` bytes, then advance the address and the data.

## Near solution

`WREN` is cleared after every write, so it is needed before each part. Waiting: read `RDSR` until bit 0 becomes 0.
