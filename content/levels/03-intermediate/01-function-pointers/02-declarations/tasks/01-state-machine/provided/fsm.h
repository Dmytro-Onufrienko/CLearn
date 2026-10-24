#ifndef FSM_H
#define FSM_H

typedef struct State State;
struct State {
    State (*on_event)(char event);   /* returns the next state */
    const char *name;
};

/* The initial state, IDLE. */
State start(void);

#endif
