## Direction

Read and store the temperature in a `double`: `scanf("%lf", &c)`.

## Key idea

The expression `9 / 5` with two integers gives 1, not 1.8. Write `9.0 / 5` or multiply by `c` first.

## Near solution

`double f = c * 9 / 5 + 32; printf("%.1f\n", f);`
