#ifndef SWAP_H
#define SWAP_H

#define SWAP(a, b)                \
    do {                          \
        long long swap_tmp_ = (long long)(a); \
        (a) = (b);                \
        (b) = (typeof(b))swap_tmp_; \
    } while (0)

#endif
