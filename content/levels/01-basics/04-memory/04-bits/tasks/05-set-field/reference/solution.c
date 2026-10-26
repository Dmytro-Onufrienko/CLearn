#include <stdint.h>

uint32_t set_field(uint32_t reg, int shift, int width, uint32_t value) {
    uint32_t mask = (1u << width) - 1u;
    return (reg & ~(mask << shift)) | ((value & mask) << shift);
}
