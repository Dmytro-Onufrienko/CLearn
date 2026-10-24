#ifndef EVENTS_H
#define EVENTS_H

#define MAX_SUBSCRIBERS 4

typedef void (*Handler)(int event);

/* 0 on success; -1 if h is already subscribed or the list is full. */
int subscribe(Handler h);
/* 0 on success, keeping the order of the others; -1 if h is not subscribed. */
int unsubscribe(Handler h);
/* Calls every subscriber in subscription order. */
void publish(int event);

#endif
