#pragma once

class Pid {
public:
    Pid(double kp, double ki, double kd, double out_min, double out_max);
    double update(double setpoint, double measured, double dt);
    void reset();

private:
    double kp_, ki_, kd_;
    double min_, max_;
    double integral_ = 0;
    double prev_error_ = 0;
    bool first_ = true;
};
