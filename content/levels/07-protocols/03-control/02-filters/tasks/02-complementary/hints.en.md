## Direction

Two steps: integrating the gyro (the prediction) and a weighted average of the prediction and the accelerometer.

## Key idea

The weights in Q15: `ALPHA` and `32768 − ALPHA` add up to 1.0. The products are in `int64_t`, and the shift by 15 restores the angle's scale.

## Near solution

`int32_t p = angle + gyro * dt_ms / 1000; return (int32_t)(((int64_t)32112 * p + (int64_t)(32768 - 32112) * acc_angle) >> 15);`
