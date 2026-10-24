#ifndef LOG_H
#define LOG_H

#include <stdio.h>

#define LOG(level, fmt, ...) printf("[" #level "] %s: " fmt "\n", __func__, __VA_ARGS__)

#endif
