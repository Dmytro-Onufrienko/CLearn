## Direction

Without protection two threads read the same value, and both write "value + 1" — one increment is lost.

## Key idea

`static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;` in `worker.c` — one for everybody.

## Near solution

`for (int i = 0; i < 1000; i++) { pthread_mutex_lock(&lock); slow_increment(&counter); pthread_mutex_unlock(&lock); } return NULL;`
