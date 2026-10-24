#ifndef FRAME_H
#define FRAME_H

#include <stddef.h>
#include <stdint.h>

/* A frame on the wire: a 2-byte length in network byte order (big-endian), then that many bytes of payload. */

/* Sends one frame; returns 0, or -1 on an error. */
int send_frame(int fd, const void *data, uint16_t len);

/* Receives one frame into buf; returns the payload length, -1 if the connection ended or failed,
   -2 if the payload does not fit into cap bytes. */
int recv_frame(int fd, void *buf, size_t cap);

#endif
