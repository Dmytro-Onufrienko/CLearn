#ifndef MESSAGES_H
#define MESSAGES_H

enum { MSG_GPS = 1, MSG_BATTERY = 2, MSG_STATUS = 3 };

typedef struct {
    int type;                                 /* MSG_..., or any other number from a newer firmware */
    union {
        struct { int lat_e6, lon_e6; } gps;   /* MSG_GPS */
        int millivolts;                       /* MSG_BATTERY */
        unsigned flags;                       /* MSG_STATUS */
    } as;
} Msg;

typedef struct {
    int has_fix;
    int lat_e6, lon_e6;   /* last position */
    int min_mv;           /* lowest battery voltage seen; starts at INT_MAX */
    unsigned flags;       /* every status flag ever reported */
    int unknown;          /* messages of unknown types */
} State;

void apply(State *s, const Msg *m);

#endif
