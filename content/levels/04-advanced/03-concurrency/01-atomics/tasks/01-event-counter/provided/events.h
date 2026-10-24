#ifndef EVENTS_H
#define EVENTS_H

void event_record(void);     /* called from an interrupt */
unsigned event_take(void);   /* called from the main loop: events since the last take, cleared atomically */
unsigned event_total(void);  /* all events ever recorded */

#endif
