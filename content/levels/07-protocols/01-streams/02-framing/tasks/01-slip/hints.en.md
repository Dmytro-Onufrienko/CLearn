## Direction

The order of checks for each byte: `END` → is the frame damaged? → am I waiting for the second escape byte? → is it `ESC`? → an ordinary byte.

## Key idea

After `ESC` substitute: `ESC_END` → 0xC0, `ESC_ESC` → 0xDB. `ESC` itself never goes into the buffer.

## Near solution

On `END`: `int r = d->broken ? -1 : (int)d->len;`, reset `len`, `escaped`, `broken` and return `r`. Before writing into the buffer check `d->len == SLIP_MAX`.
