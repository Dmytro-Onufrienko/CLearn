## Direction

Compute the three numbers with ordinary operators, then write them through the addresses.

## Key idea

You have to write into the caller's variables: `*h = …`, not `h = …` (the latter only changes the local copy of the address). The minutes are what is left after the hours, divided by 60: `total % 3600 / 60`.

## Near solution

`*h = total / 3600; *m = total % 3600 / 60; *s = total % 60;`
