#ifndef PACKET_H
#define PACKET_H

#include <stddef.h>
#include <stdint.h>

enum { PKT_OK, PKT_TOO_SHORT, PKT_BAD_SYNC, PKT_BAD_TYPE, PKT_BAD_LENGTH, PKT_BAD_CRC };

/* The first reason to reject the packet, in the order above; PKT_OK when it is valid. */
int validate(const uint8_t *p, size_t n);

#endif
