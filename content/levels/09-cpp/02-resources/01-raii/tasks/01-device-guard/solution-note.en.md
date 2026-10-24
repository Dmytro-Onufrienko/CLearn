Look at the early `return` and at `pair`: not a single manual `dev_close`, and the closes happen in the right, reverse order. That is what RAII does on every way out.
