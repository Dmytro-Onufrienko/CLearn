## Direction

Three masks: `ARMED = 0b0000'0001`, `GPS_FIX = 0b0000'1000`, `MODE = 0b0111'0000`.

## Key idea

The `mode` field starts at bit 4: shift the value by 4 and trim it with the mask.

## Near solution

`return (armed ? ARMED : 0) | (gps_fix ? GPS_FIX : 0) | ((mode << 4) & MODE);` with `constexpr uint8_t` masks.
