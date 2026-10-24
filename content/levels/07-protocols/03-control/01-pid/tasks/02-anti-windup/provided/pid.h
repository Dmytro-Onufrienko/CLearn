#ifndef PID_H
#define PID_H

#include <stdbool.h>
#include <stdint.h>

typedef struct {
    int32_t kp, ki, kd;          /* gains, Q16.16 */
    int32_t out_min, out_max;    /* output limits */
    int64_t integral;            /* the sum of ki * error, Q16.16 */
    int32_t prev_measured;
    bool first;                  /* no derivative on the first step */
} Pid;

void pid_init(Pid *p, int32_t kp, int32_t ki, int32_t kd, int32_t out_min, int32_t out_max);
int32_t pid_step(Pid *p, int32_t setpoint, int32_t measured);

#endif
