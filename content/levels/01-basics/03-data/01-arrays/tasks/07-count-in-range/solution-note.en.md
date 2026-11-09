Almost every "how many / where in a sorted array" task reduces to two functions: the first element ≥ v and
the first element > v. The difference of positions is the count, and for integers `> y` is the same as `≥ y + 1`,
so one function is enough. The typical mistake is searching the bound with `≥ y`: then values equal to y are
lost.
