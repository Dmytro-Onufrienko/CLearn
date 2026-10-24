#include "pid.h"

void pid_init(Pid *p, int32_t kp, int32_t ki, int32_t kd, int32_t out_min, int32_t out_max) {
    p->kp = kp;
    p->ki = ki;
    p->kd = kd;
    p->out_min = out_min;
    p->out_max = out_max;
    p->integral = 0;
    p->prev_measured = 0;
    p->first = true;
}

int32_t pid_step(Pid *p, int32_t setpoint, int32_t measured) {
    int32_t e = setpoint - measured;
    int64_t d = p->first ? 0 : -(int64_t)p->kd * (measured - p->prev_measured);
    p->first = false;
    p->prev_measured = measured;
    int64_t integral = p->integral + (int64_t)p->ki * e;
    int64_t u = ((int64_t)p->kp * e + integral + d) >> 16;
    if ((u > p->out_max && e > 0) || (u < p->out_min && e < 0)) {
        u = ((int64_t)p->kp * e + p->integral + d) >> 16;   /* saturated: do not integrate further */
    } else {
        p->integral = integral;
    }
    if (u > p->out_max) u = p->out_max;
    if (u < p->out_min) u = p->out_min;
    return (int32_t)u;
}
