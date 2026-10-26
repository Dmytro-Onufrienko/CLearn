#include <stdint.h>

unsigned get_field(uint32_t reg, int shift, int width) {
    return (reg & ((1u << width) - 1u)) >> shift;
}
