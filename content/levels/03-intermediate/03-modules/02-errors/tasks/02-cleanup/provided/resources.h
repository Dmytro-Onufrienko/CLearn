#ifndef RESOURCES_H
#define RESOURCES_H

#include <stddef.h>
#include <stdio.h>

/* Wrappers that count what is open; use them instead of fopen/fclose/malloc/free. */
FILE *res_open(const char *path, const char *mode);
void res_close(FILE *f);            /* NULL is allowed */
void *res_alloc(size_t size);
void res_free(void *p);             /* NULL is allowed */

/* Copies in_path to out_path in upper case. 0, or -1 input, -2 memory, -3 output, -4 read/write error. */
int convert(const char *in_path, const char *out_path);

#endif
