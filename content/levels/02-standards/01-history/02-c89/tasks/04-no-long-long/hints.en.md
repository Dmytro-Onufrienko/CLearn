## Direction

A single `unsigned long` overflows. Keep the total in two variables — like writing a big number with two "digits" in a large base.

## Key idea

Use the base 10⁹: each reading splits into `v / 10⁹` and `v % 10⁹`. After adding, carry the low part into the high one as soon as it reaches 10⁹. Print the high part and the low part padded with zeros to 9 digits.

## Near solution

`hi += v / BASE; lo += v % BASE; if (lo >= BASE) { lo -= BASE; hi++; }`, at the end `printf("%lu%09lu\n", hi, lo)` or just `lo` when `hi == 0`.
