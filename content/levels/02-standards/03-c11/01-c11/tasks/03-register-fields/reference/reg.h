#ifndef REG_H
#define REG_H

#include <stdint.h>

typedef union {
    uint32_t raw;
    struct {
        uint32_t enable : 1;
        uint32_t mode : 3;
        uint32_t prescaler : 8;
        uint32_t : 20;
    };
} ControlReg;

#endif
