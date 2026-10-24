#ifndef SWAP_H
#define SWAP_H

#define SWAP(a, b)                \
    do {                          \
        typeof(a) swap_tmp_ = (a); \
        (a) = (b);                \
        (b) = swap_tmp_;          \
    } while (0)

#endif
