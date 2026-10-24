## Direction

The register index is `pin / 8` (or `pin >> 3`), the shift `4 * (pin % 8)`.

## Key idea

The field must be cleared: `reg &= ~(0xFu << shift)`, and only then `reg |= (af & 0xFu) << shift`.

## Near solution

`unsigned shift = 4 * (pin % 8); port->AFR[pin / 8] = (port->AFR[pin / 8] & ~(0xFu << shift)) | ((af & 0xFu) << shift);` and reading `(port->AFR[pin / 8] >> shift) & 0xFu`.
