/* Other modules of the firmware with their own global state. */
#include <stddef.h>

size_t count = 0;
size_t head = 0;
char entries[1] = { 0 };
char buffer[1] = { 0 };
