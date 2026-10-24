#ifndef SIG_H
#define SIG_H

#include <stdbool.h>

void install_handlers(void);   /* SIGTERM: ask the program to stop */
bool should_stop(void);        /* true once SIGTERM has arrived */

#endif
