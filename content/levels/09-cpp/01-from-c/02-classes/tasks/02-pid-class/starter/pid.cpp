#include "pid.hpp"

Pid::Pid(double kp, double ki, double kd, double out_min, double out_max) : kp_(kp), ki_(ki), kd_(kd), min_(out_min), max_(out_max) {}

double Pid::update(double setpoint, double measured, double dt) {
    return 0;
}

void Pid::reset() {
}
