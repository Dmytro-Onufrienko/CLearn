The identity `a == (a / b) * b + a % b` is always guaranteed, but the rounding direction in C89 is not. Checking the remainder's sign gives rounding down regardless of the compiler.
