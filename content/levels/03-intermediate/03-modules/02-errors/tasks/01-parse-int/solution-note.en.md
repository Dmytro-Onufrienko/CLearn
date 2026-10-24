`strtol` with `end` and `errno` tells apart every case that `atoi` silently swallows. The double range check makes the code the same on 32- and 64-bit platforms.
