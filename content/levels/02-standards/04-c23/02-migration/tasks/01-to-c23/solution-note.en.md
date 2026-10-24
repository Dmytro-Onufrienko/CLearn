Two typical reasons old code does not build on C23: a home-made `bool` and K&R definitions. A conditional `<stdbool.h>` and prototypes make the code compatible with every version from C99.
