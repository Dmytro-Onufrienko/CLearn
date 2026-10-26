## Direction

Each construct is the set of standards that accept it. The project builds with the intersection of these sets.

## Key idea

Five standards are five bits: a set becomes a mask, and the intersection is bitwise `&`. Start with the mask "all five" and for each construct do `ok &= construct_mask`.

## Near solution

A table `{ "gets", S89 | S99 }, …`; for a project `unsigned ok = 31;` then `ok &= …` for each name; print the bits from the lowest (c89) to the highest (c23), or `none` if `ok == 0`.
