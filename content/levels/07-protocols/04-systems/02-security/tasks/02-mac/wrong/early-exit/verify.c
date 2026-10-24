#include <stdbool.h>
#include <string.h>

#include "mac.h"

bool frame_verify(const uint8_t *frame, size_t n, const uint8_t key[16]) {
    if (n < MAC_TAG) return false;
    size_t len = n - MAC_TAG;
    uint32_t tag = (uint32_t)siphash24(key, frame, len);
    uint8_t expected[MAC_TAG];
    for (int i = 0; i < MAC_TAG; i++) expected[i] = (uint8_t)(tag >> (8 * i));
    for (int i = 0; i < MAC_TAG; i++)
        if (frame[len + i] != expected[i]) return false;
    return true;
}
