#ifndef REG_H
#define REG_H

#include <stdint.h>

typedef union {
    uint32_t raw;
    /* anonymous structure with enable, mode, prescaler */
} ControlReg;

#endif
