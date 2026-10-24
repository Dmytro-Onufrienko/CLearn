#ifndef MINSTACK_H
#define MINSTACK_H

#include <stdbool.h>

typedef struct MinStack MinStack;

MinStack *ms_create(void);
void ms_destroy(MinStack *s);
bool ms_push(MinStack *s, int v);   /* false when out of memory */
int ms_pop(MinStack *s);            /* never called on an empty stack */
int ms_min(const MinStack *s);      /* never called on an empty stack */

#endif
