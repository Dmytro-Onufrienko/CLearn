## Напрям

Без захисту два потоки читають одне й те саме значення, і обидва записують «значення + 1» — одне збільшення губиться.

## Ключова ідея

`static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;` у `worker.c` — один на всіх.

## Майже рішення

`for (int i = 0; i < 1000; i++) { pthread_mutex_lock(&lock); slow_increment(&counter); pthread_mutex_unlock(&lock); } return NULL;`
