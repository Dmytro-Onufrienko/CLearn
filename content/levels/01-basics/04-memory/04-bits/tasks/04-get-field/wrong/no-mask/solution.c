#include <stdint.h>

unsigned get_field(uint32_t reg, int shift, int width) {
    return reg >> shift;
}
