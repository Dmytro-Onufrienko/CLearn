#ifndef RACE_H
#define RACE_H

extern long counter;                    /* shared by every worker thread */
void slow_increment(long *value);       /* read, let other threads run, write back: not atomic */

#endif
