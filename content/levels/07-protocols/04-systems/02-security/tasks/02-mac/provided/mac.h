#ifndef MAC_H
#define MAC_H

#include <stddef.h>
#include <stdint.h>

#define MAC_TAG 4   /* the low 32 bits of SipHash-2-4, little-endian, after the payload */

/* SipHash-2-4 of msg under a 128-bit key. */
uint64_t siphash24(const uint8_t key[16], const uint8_t *msg, size_t n);

#endif
