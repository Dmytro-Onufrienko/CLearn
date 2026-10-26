## Direction

A power is the base multiplied by itself exp times.

## Key idea

Start with the result 1, not `base`: then for exp = 0 the loop runs zero times and the answer is correct. Keep the result in a `long long`.

## Near solution

`long long r = 1; for (int i = 0; i < exp; i++) r *= base; return r;`
