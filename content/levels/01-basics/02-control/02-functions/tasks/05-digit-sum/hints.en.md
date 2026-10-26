## Direction

Take digits off the number one at a time from the end, until nothing is left.

## Key idea

`x % 10` is the last digit, `x / 10` is the number without it. Repeat while x is greater than 0: then the leading digit is processed too.

## Near solution

`int s = 0; while (x > 0) { s += x % 10; x /= 10; } return s;`
