#include <pthread.h>
#include <stdint.h>
#include <stddef.h>

typedef struct {
    const int32_t *a;
    size_t from, to;
    long long sum;
} Part;

static void *sum_part(void *arg) {
    Part *p = arg;
    p->sum = 0;
    for (size_t i = p->from; i < p->to; i++) p->sum += p->a[i];
    return NULL;
}

long long parallel_sum(const int32_t *a, size_t n, int threads) {
    pthread_t t[16];
    Part parts[16];
    size_t chunk = n / (size_t)threads;
    for (int k = 0; k < threads; k++) {
        parts[k].a = a;
        parts[k].from = (size_t)k * chunk;
        parts[k].to = k == threads - 1 ? n : (size_t)(k + 1) * chunk;
        pthread_create(&t[k], NULL, sum_part, &parts[k]);
    }
    long long total = 0;
    for (int k = 0; k < threads; k++) {
        pthread_join(t[k], NULL);
        total += parts[k].sum;
    }
    return total;
}
