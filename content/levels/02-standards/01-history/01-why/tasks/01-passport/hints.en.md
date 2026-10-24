## Direction

An `if` chain or a `switch` over exact values.

## Key idea

Compare for equality, not "greater or equal": values between the known ones are `unknown`.

## Near solution

`switch (version) { case 0: return "C89"; case 199409: return "C95"; … default: return "unknown"; }` — a `long` is allowed in a `switch`.
