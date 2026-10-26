## Direction

Look at the declaration above `main`. What do empty parentheses mean in C99, and what in C23?

## Key idea

In C99 `f()` means "parameters unknown", and the compiler does not check calls. In C23 `f()` means the same as `f(void)`, so a call with arguments is an error. The declaration must list the parameter types.

## Near solution

Replace `static unsigned char crc8_step();` with `static unsigned char crc8_step(unsigned char crc, unsigned char byte);`.
