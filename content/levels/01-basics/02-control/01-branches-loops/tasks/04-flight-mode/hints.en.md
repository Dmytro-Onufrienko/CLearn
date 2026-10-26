## Direction

A `for` loop of q steps; on every step read a code and choose the name.

## Key idea

End every `case` with `break`, otherwise execution falls through into the next `case` and the next name overwrites it. Everything not in the table is caught by `default`.

## Near solution

`switch (code) { case 0: name = "IDLE"; break; … default: name = "UNKNOWN"; }`, then `printf("%d %s\n", code, name);`
