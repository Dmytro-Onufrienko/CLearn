#ifndef CALIB_H
#define CALIB_H

#include <stdint.h>

typedef struct {
    uint16_t id;
    int16_t offset;
} CalibEntry;

/* Registers an entry in the .calib section; the linker script gathers all of them between __calib_start and __calib_end. */
#define CALIB(name, id, offset) __attribute__((section(".calib"), used)) static const CalibEntry name = { id, offset }

extern const CalibEntry __calib_start[], __calib_end[];

#endif
