Prototypes before the first call are the main thing C89 added to K&R. Without them the compiler guessed `int f()`, and a function returning `double` returned garbage.
